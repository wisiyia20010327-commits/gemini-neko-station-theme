import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { CREW, resolveCrew, buildChatSceneSvg, buildColumnScrimSvg, buildThemeJson, atomicWriteFile } from './render-overlay.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const pluginRoot = process.env.PLUGIN_ROOT || path.resolve(__dirname, '..');

const SVG_MAX_BYTES = 512 * 1024;
const SUBAGENT_TTL_MS = 12 * 60 * 1000;
const PRIMARY_WORKING_TTL_MS = 10 * 60 * 1000;

function readStdin(timeoutMs = 1500) {
  return new Promise((resolve) => {
    let data = '';
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      clearTimeout(timer);
      resolve(data);
    };
    const timer = setTimeout(finish, timeoutMs);
    process.stdin.setEncoding('utf8');
    process.stdin.on('data', (chunk) => {
      data += chunk;
    });
    process.stdin.on('end', finish);
    process.stdin.on('error', finish);
    process.stdin.resume();
  });
}

function appendLog(logPath, entry) {
  try {
    let lines = [];
    if (fs.existsSync(logPath)) {
      lines = fs.readFileSync(logPath, 'utf8').split(/\r?\n/).filter(Boolean);
      if (lines.length > 180) lines = lines.slice(-120);
    }
    lines.push(JSON.stringify(entry));
    fs.writeFileSync(logPath, lines.join('\n') + '\n', 'utf8');
  } catch {}
}

function cleanupOldSceneSvgs(assetsDir, keepNames) {
  try {
    const keepSet = new Set(keepNames);
    for (const name of fs.readdirSync(assetsDir)) {
      if ((name.startsWith('chat_scene_') || name.startsWith('column_scrim_')) && name.endsWith('.svg') && !keepSet.has(name)) {
        try { fs.unlinkSync(path.join(assetsDir, name)); } catch {}
      }
    }
  } catch {}
}

function safeReadJson(p, fallback) {
  try {
    if (fs.existsSync(p)) return JSON.parse(fs.readFileSync(p, 'utf8'));
  } catch {}
  return fallback;
}

async function main() {
  let payload = {};
  try {
    const raw = await readStdin();
    if (raw && raw.trim()) payload = JSON.parse(raw);
  } catch {
    payload = {};
  }

  const event = String(payload.hookEventName || '');
  const rawModel = String(payload.modelName || '');
  const cid = String(payload.conversationId || 'default');
  const now = Date.now();

  try {
    appendLog(path.join(pluginRoot, 'hooks', 'events.jsonl'), {
      ts: new Date(now).toISOString(),
      event,
      modelName: rawModel,
      invocationNum: payload.invocationNum,
      terminationReason: payload.terminationReason,
      fullyIdle: payload.fullyIdle,
      conversationId: cid,
    });

    if (event !== 'PreInvocation' && event !== 'Stop') {
      process.stdout.write('{}\n');
      return;
    }

    const statePath = path.join(pluginRoot, 'hooks', 'state.json');
    const prev = {
      role: 'neon',
      status: 'standby',
      rawModel: '',
      seq: 0,
      lastFile: '',
      primaryId: '',
      primaryTs: 0,
      subagents: {},
      sig: '',
      ...safeReadJson(statePath, {}),
    };

    const crew = resolveCrew(rawModel);
    const subagents = { ...(prev.subagents || {}) };

    for (const [subId, info] of Object.entries(subagents)) {
      if (!info || now - (Number(info.lastTs) || 0) > SUBAGENT_TTL_MS) {
        delete subagents[subId];
      }
    }

    let primaryId = prev.primaryId || '';
    let primaryRole = prev.role || crew.key;
    let primaryStatus = prev.status || 'standby';
    let primaryModel = prev.rawModel || rawModel;
    let primaryTs = Number(prev.primaryTs) || 0;

    const primaryStillActive =
      Boolean(primaryId) &&
      primaryStatus === 'working' &&
      now - primaryTs < PRIMARY_WORKING_TTL_MS;

    if (event === 'PreInvocation') {
      if (primaryStillActive && cid !== primaryId) {
        subagents[cid] = { key: crew.key, rawModel, lastTs: now };
      } else {
        delete subagents[cid];
        primaryId = cid;
        primaryRole = crew.key;
        primaryStatus = 'working';
        primaryModel = rawModel;
        primaryTs = now;
      }
    } else if (event === 'Stop') {
      const isIdle = payload.fullyIdle !== false;
      if (cid === primaryId || !primaryId) {
        primaryId = cid;
        primaryRole = crew.key;
        primaryModel = rawModel || primaryModel;
        primaryStatus = isIdle ? 'standby' : 'working';
        primaryTs = now;
        if (isIdle) {
          for (const [subId, info] of Object.entries(subagents)) {
            if (now - (Number(info.lastTs) || 0) > 45_000) delete subagents[subId];
          }
        }
      } else if (subagents[cid]) {
        if (isIdle) {
          delete subagents[cid];
        } else {
          subagents[cid] = { ...subagents[cid], key: crew.key, rawModel: rawModel || subagents[cid].rawModel, lastTs: now };
        }
      } else if (!primaryStillActive) {
        primaryId = cid;
        primaryRole = crew.key;
        primaryModel = rawModel || primaryModel;
        primaryStatus = isIdle ? 'standby' : 'working';
        primaryTs = now;
      }
    }

    const activeSubList = Object.values(subagents).map((s) => ({ key: s.key }));
    const subKeysSig = activeSubList.map((s) => s.key).sort().join(',');
    const nextSig = `${primaryRole}|${primaryStatus}|${primaryModel}|${subKeysSig}`;

    const nextStateBase = {
      role: primaryRole,
      status: primaryStatus,
      rawModel: primaryModel,
      primaryId,
      primaryTs,
      subagents,
      sig: nextSig,
      updatedAt: new Date(now).toISOString(),
    };

    if (nextSig !== prev.sig || !prev.lastFile) {
      const avatars = safeReadJson(path.join(pluginRoot, 'hooks', 'crew_avatars.json'), {});
      const seatPortraits = safeReadJson(path.join(pluginRoot, 'hooks', 'seat_portraits.json'), {});
      const bgObj = safeReadJson(path.join(pluginRoot, 'hooks', 'scene_bg.json'), {});
      const googleFont = safeReadJson(path.join(pluginRoot, 'hooks', 'google_sans.json'), {});
      const googleSansUri = googleFont?.dataUri || '';

      const primaryCrew = CREW[primaryRole] || crew;
      const portraitEntry = seatPortraits[primaryCrew.key] || null;
      let chosenPortrait = null;
      if (portraitEntry && typeof portraitEntry === 'object' && (portraitEntry.working || portraitEntry.standby)) {
        chosenPortrait = primaryStatus === 'working'
          ? (portraitEntry.working || portraitEntry.standby)
          : (portraitEntry.standby || portraitEntry.working);
      } else {
        chosenPortrait = portraitEntry;
      }
      const portraitUri = typeof chosenPortrait === 'string' ? chosenPortrait : (chosenPortrait?.dataUri || '');
      const portraitSeated = Boolean(chosenPortrait && typeof chosenPortrait === 'object' && chosenPortrait.seated);
      const animSprite = (primaryStatus === 'working' && chosenPortrait && typeof chosenPortrait === 'object' && chosenPortrait.animSprite)
        ? chosenPortrait.animSprite
        : null;

      // Dynamic Leave-Lounge-to-Desk background key!
      // When working -> coworker vanishes from lounge/sofa/window & sits at her real 3D desk!
      // When standby -> everyone hangs out together in the orbital lounge!
      const hallStateKey = primaryStatus === 'working' && bgObj.chatBgs?.[`work_${primaryCrew.key}`]
        ? `work_${primaryCrew.key}`
        : 'all6';
      const chosenChatBg = animSprite
        ? ((bgObj.chatBgsAnim && bgObj.chatBgsAnim[hallStateKey]) || (bgObj.chatBgs && bgObj.chatBgs[hallStateKey]) || bgObj.chatBg || '')
        : ((bgObj.chatBgs && bgObj.chatBgs[hallStateKey]) || bgObj.chatBg || '');
      const chosenStationBg = animSprite
        ? (typeof bgObj.stationBgAnim === 'string' ? bgObj.stationBgAnim : (bgObj.stationBg || ''))
        : (bgObj.stationBg || '');
      const chosenMullionsBg = animSprite && bgObj.stationBgAnim === ''
        ? ''
        : (bgObj.mullionsBg || '');
      const chosenHomeUpSrc = (bgObj.homeUpByState && bgObj.homeUpByState[hallStateKey])
        || bgObj.homeUpSrc
        || 'assets/agy_hall_v3_5_home_all6_up_4k.webp';

      const nextSeq = (Number(prev.seq) || 0) + 1;
      const svgFileName = `chat_scene_${primaryCrew.key}_${primaryStatus}_${nextSeq}.svg`;
      const svgRelPath = `assets/${svgFileName}`;
      const scrimFileName = `column_scrim_${primaryCrew.key}_${primaryStatus}_${nextSeq}.svg`;
      const scrimRelPath = `assets/${scrimFileName}`;
      const assetsDir = path.join(pluginRoot, 'assets');
      const themesDir = path.join(pluginRoot, 'themes');
      const svgAbsPath = path.join(assetsDir, svgFileName);
      const scrimAbsPath = path.join(assetsDir, scrimFileName);
      // Auto-detect theme JSON file so the exact same hook works in both `gemini-neko-station-theme` and `orbital-station-theme`!
      const existingThemeFile = fs.existsSync(themesDir)
        ? (fs.readdirSync(themesDir).find((f) => f.endsWith('.json') && !f.includes('.tmp')) || 'gemini-neko-station.json')
        : 'gemini-neko-station.json';
      const themeId = existingThemeFile.replace(/\.json$/i, '');
      const themeAbsPath = path.join(themesDir, existingThemeFile);

      let svgContent = buildChatSceneSvg({
        crew: primaryCrew,
        status: primaryStatus,
        rawModel: primaryModel || primaryCrew.name,
        avatarDataUri: avatars[primaryCrew.key] || '',
        agyHostAvatarDataUri: avatars.agyHost || avatars.agy || '',
        seatPortraitDataUri: portraitUri,
        seatPortraitSeated: portraitSeated,
        seatAnimSprite: animSprite,
        googleSansDataUri: googleSansUri,
        subagents: activeSubList,
        bgDataUri: chosenChatBg,
        stationDataUri: chosenStationBg,
        mullionsDataUri: chosenMullionsBg,
        stationBox: bgObj.stationBox || null,
      });

      if (Buffer.byteLength(svgContent, 'utf8') > SVG_MAX_BYTES && googleSansUri) {
        // Graceful fallback 1: drop embedded font before touching portrait or AGY dock
        svgContent = buildChatSceneSvg({
          crew: primaryCrew,
          status: primaryStatus,
          rawModel: primaryModel || primaryCrew.name,
          avatarDataUri: avatars[primaryCrew.key] || '',
          agyHostAvatarDataUri: avatars.agyHost || avatars.agy || '',
          seatPortraitDataUri: portraitUri,
          seatPortraitSeated: portraitSeated,
          seatAnimSprite: null,
          googleSansDataUri: '',
          subagents: activeSubList,
          bgDataUri: (bgObj.chatBgs && bgObj.chatBgs[hallStateKey]) || bgObj.chatBg || '',
          stationDataUri: bgObj.stationBg || '',
          mullionsDataUri: bgObj.mullionsBg || '',
          stationBox: bgObj.stationBox || null,
        });
      }

      if (Buffer.byteLength(svgContent, 'utf8') > SVG_MAX_BYTES && animSprite) {
        // First graceful fallback: keep crisp static Retina portrait + full BG
        svgContent = buildChatSceneSvg({
          crew: primaryCrew,
          status: primaryStatus,
          rawModel: primaryModel || primaryCrew.name,
          avatarDataUri: avatars[primaryCrew.key] || '',
          seatPortraitDataUri: portraitUri,
          seatPortraitSeated: portraitSeated,
          seatAnimSprite: null,
          subagents: activeSubList,
          bgDataUri: (bgObj.chatBgs && bgObj.chatBgs[hallStateKey]) || bgObj.chatBg || '',
          stationDataUri: bgObj.stationBg || '',
          mullionsDataUri: bgObj.mullionsBg || '',
          stationBox: bgObj.stationBox || null,
        });
      }

      if (Buffer.byteLength(svgContent, 'utf8') > SVG_MAX_BYTES) {
        svgContent = buildChatSceneSvg({
          crew: primaryCrew,
          status: primaryStatus,
          rawModel: primaryModel || primaryCrew.name,
          avatarDataUri: avatars[primaryCrew.key] || '',
          seatPortraitDataUri: '',
          seatPortraitSeated: false,
          seatAnimSprite: null,
          subagents: activeSubList,
          bgDataUri: (bgObj.chatBgs && bgObj.chatBgs[hallStateKey]) || bgObj.chatBg || '',
          stationDataUri: bgObj.stationBg || '',
          mullionsDataUri: bgObj.mullionsBg || '',
          stationBox: bgObj.stationBox || null,
        });
      }

      const scrimContent = buildColumnScrimSvg({
        crew: primaryCrew,
        status: primaryStatus,
        subagents: activeSubList,
      });

      atomicWriteFile(svgAbsPath, svgContent);
      atomicWriteFile(scrimAbsPath, scrimContent);

      const themeObj = buildThemeJson(svgRelPath, chosenHomeUpSrc, scrimRelPath, themeId);
      atomicWriteFile(themeAbsPath, JSON.stringify(themeObj, null, 2) + '\n');

      atomicWriteFile(
        statePath,
        JSON.stringify({ ...nextStateBase, hallState: hallStateKey, seq: nextSeq, lastFile: svgFileName, lastScrim: scrimFileName }, null, 2) + '\n',
      );

      cleanupOldSceneSvgs(assetsDir, [svgFileName, prev.lastFile, scrimFileName, prev.lastScrim].filter(Boolean));
    } else {
      atomicWriteFile(
        statePath,
        JSON.stringify({ ...nextStateBase, seq: Number(prev.seq) || 0, lastFile: prev.lastFile }, null, 2) + '\n',
      );
    }
  } catch {}

  if (event === 'Stop') {
    process.stdout.write(JSON.stringify({ decision: 'allow' }) + '\n');
  } else {
    process.stdout.write('{}\n');
  }
}

main();
