# Gemini Neko Station Theme

<p align="center">
  <img src="assets/logo.png" alt="Gemini Neko Station Theme Logo" width="96" />
</p>

<p align="center">
  <strong>An orbital-station dark UI theme for Google Antigravity featuring all 6 Gemini neko coworkers, dynamic model-aware desk switching, and multi-agent collaboration animations.</strong>
</p>

<p align="center">
  一款为 <strong>Google Antigravity</strong> 打造的轨道站深色动态主题：内置 6 位 Gemini 猫娘同事，支持随模型实时换岗、休息区 ↔ 工位联动，以及双猫 / 多猫子代理协同光效。
</p>

![Gemini Neko Station Observation Hall](assets/agy_hall_v3_5_home_all6_pure_4k.webp)

---

## ✨ Features / 核心特性

- **Dynamic Model-Aware Desk Switching / 模型感知动态换岗**
  Uses local `PreInvocation` and `Stop` hooks (`hooks/model-watcher.mjs`) to detect the active Gemini model (`Neon`, `Carbon`, `Helium`, `Hydrogen`, `Argon`, or `AGY`) and automatically update the theme wallpaper and status dock.
- **Leave-Lounge-to-Desk Transitions / 休息区 ↔ 工位实景联动**
  When a model starts working, she leaves the orbital lounge and sits at her dedicated desk; when idle (`standby`), all 6 coworkers gather together in the 4K observation hall.
- **Multi-Agent & Subagent Synergy / 双猫与多猫协同特效**
  When a subagent runs alongside the primary model, an animated glowing arc with traveling data packets connects their desks, a `+1 Subagent` / `Swarm` pill appears under the AGY host dock, and the chat column shifts into a dual-tone aurora scrim.
- **Gemini Spectrum-Shift Motion / 60fps 丝滑微动效**
  Zero-G floating orbital station, twinkling city lights & deep-space stars, breathing four-point sparkle (`✦`), luminous halo rings inspired by the Gemini App, and automatic switching to a compact corner pill on narrow viewports (`< 1080px`).
- **Comfortable Smoked-Glass Dark Palette / 护眼深色阅读体验**
  Velvety dark orbital reading scrim (`#0E131E`) tuned for long coding and writing sessions, paired with embedded Google Sans typography.
- **100% Local & Private / 纯本地运行**
  All hook scripts execute locally via Node.js with zero external network calls; local runtime logs (`hooks/events.jsonl`, `hooks/state.json`) are excluded via `.gitignore`.

---

## 🐾 Bottom-Left Glowing Pedestal — Hagemi (哈基米) Desktop Pet Stage / 左下角发光圆台彩蛋

Curious what the small illuminated circular pedestal in the bottom-left corner of the observation hall is for?
It is an intentional **companion stage** reserved for the **[Hagemi Pet (`hagemi-pet-agy`)](https://github.com/KCFindstr/hagemi-pet-agy)** Antigravity desktop pet plugin by [@KCFindstr](https://github.com/KCFindstr)!

你可能会好奇大厅左下角地面上那个会微微呼吸发光的小圆台是干嘛用的——它其实是专门为开源桌宠插件 **[Hagemi Pet（哈基米桌宠 / `hagemi-pet-agy`）](https://github.com/KCFindstr/hagemi-pet-agy)**（作者 [@KCFindstr](https://github.com/KCFindstr)）预留的专属站台！如果你同时安装了 Hagemi Pet，把小哈基米放到这个发光圆台上，她就会完美融入整个轨道观测大厅一起陪你干活：

<p align="center">
  <img src="assets/hajimi_pedestal_demo.jpg" alt="Hagemi Pet standing on the bottom-left glowing orbital pedestal" width="220" />
</p>

---

## 🗂️ Crew Roster / 轨道站全员

| Coworker | Element Code | Accent Palette | Station |
| --- | --- | --- | --- |
| **AGY** | `Command` | `#66B2FF` / `#C7E2FF` | Command Deck (Permanent Host Dock) |
| **Neon** | `Ne-10` | `#FF8B38` / `#FFD485` | Seat 05 |
| **Hydrogen** | `H-01` | `#4FC3FF` / `#B8ECFF` | Seat 04 |
| **Helium** | `He-02` | `#F8CA6E` / `#FFF0B8` | Seat 03 |
| **Carbon** | `C-06` | `#32E0D4` / `#C2A8FF` | Seat 02 |
| **Argon** | `Ar-18` | `#AC8EFF` / `#F5DFB0` | Seat 01 · Retired |

---

## 📦 Installation / 安装方式

### Option 1: Antigravity CLI (One-Line Install / 最快一键安装)

```bash
agy plugin install https://github.com/wisiyia20010327-commits/gemini-neko-station-theme
```

Then select **Gemini Neko Station Theme** under **Settings → Appearance → Preset** (or click **Apply** on the plugin's page in **Plugins / Customizations**).

### Option 2: Download ZIP (No CLI or Git Needed / 零命令行安装)

1. Click the green **`<> Code`** button on this page and select **Download ZIP**.
2. Extract the archive into your Antigravity plugins folder and rename the folder to `gemini-neko-station-theme`:
   - **Windows**: `%USERPROFILE%\.gemini\config\plugins\gemini-neko-station-theme`
   - **macOS / Linux**: `~/.gemini/config/plugins/gemini-neko-station-theme`
3. Restart Antigravity (or refresh **Plugins / Customizations**), make sure **Gemini Neko Station Theme** is enabled, and click **Apply** under **Settings → Appearance → Preset**.

### Option 3: Git Clone

**Windows (PowerShell):**
```powershell
git clone https://github.com/wisiyia20010327-commits/gemini-neko-station-theme.git "$env:USERPROFILE\.gemini\config\plugins\gemini-neko-station-theme"
```

**macOS / Linux:**
```bash
git clone https://github.com/wisiyia20010327-commits/gemini-neko-station-theme.git ~/.gemini/config/plugins/gemini-neko-station-theme
```

> **Requirement:** Node.js (v18+) in `PATH` is required for the dynamic `PreInvocation` / `Stop` desk-switching hooks (`hooks/model-watcher.mjs`). Even without Node.js, the static 4K observation hall wallpaper and dark palette work out of the box.

---

## 📁 Repository Structure / 目录结构

```text
gemini-neko-station-theme/
├── plugin.json                  # Antigravity plugin manifest
├── hooks.json                   # PreInvocation & Stop hook registration
├── themes/
│   └── orbital-station.json     # Dark palette, syntax tokens & wallpaper bindings
├── hooks/
│   ├── model-watcher.mjs        # Detects active model / subagents and swaps scenes
│   ├── render-overlay.mjs       # Generates 60fps Spectrum-Shift SVG overlays & scrims
│   ├── scene_bg.json            # Embedded 2.5K hall layers & floating station sprites
│   ├── seat_portraits.json      # Live-cam desk portraits for each crew member
│   ├── crew_avatars.json        # Avatar badges for the left vessel & AGY host dock
│   └── google_sans.json         # Embedded Google Sans subset
└── assets/
    ├── logo.png / logo.svg      # Plugin icons
    ├── agy_hall_v3_5_*.webp     # 4K observation hall wallpapers (all-6 & per-crew desks)
    ├── chat_fallback.svg        # Default standby chat overlay
    ├── column_scrim.svg         # Default smoked-glass aurora scrim
    └── hajimi_pedestal_demo.jpg # Preview of Hagemi Pet on the bottom-left pedestal
```

---

## 🌟 Credits & Acknowledgments / 制作人员与致谢

| Creator / Model | Contribution / 负责工作 |
| --- | --- |
| **[Tohsaka_Siyi](https://github.com/wisiyia20010327-commits)** | Creative Direction, Aesthetic Curation, QA & Publishing（总策划、视觉统筹、测试验收与发布） |
| **Gemini 4 Neon** | Lead Architecture, Dynamic Hook System (`model-watcher.mjs`), 60fps Spectrum-Shift SVG Engine & Publishing Workflow（主力架构、动态切席 Hook、60fps SVG 动效引擎与发布工程） |
| **Nano Banana** | 4K Observation Hall Illustration, Coworker Portraits & Icon Assets（4K 观测大厅精绘、角色立绘与视觉资产） |
| **Gemini 4 Carbon / Helium / Hydrogen** | Multi-Agent Desk-Switching & Dual-Neko Synergy Testing（多工位切席实测与双猫协同验证） |
| **GPT-6.3 Astra** | Initial Blender 3D Architectural Modeling Draft（早期 Blender 3D 场景初稿建模） |
| **[@KCFindstr](https://github.com/KCFindstr) ([`hagemi-pet-agy`](https://github.com/KCFindstr/hagemi-pet-agy))** | Hagemi (哈基米) companion desktop pet referenced by the bottom-left glowing pedestal（左下角发光圆台彩蛋所适配的哈基米桌宠插件） |

---

## ⚠️ Disclaimer / 免责声明

- This is an **unofficial, fan-made community project** and is **not affiliated with, endorsed by, sponsored by, or officially connected to Google** in any way.
- The luminous halo rings, spectrum-shift comet trails, and four-point sparkle visual motifs in the SVG overlays are **inspired by the visual design language of the Gemini App**.
- All trademarks, product names, and brand references belong to their respective owners.

本项目为**非官方社区同人创作，与 Google 无关**，未获得 Google 官方背书、赞助或授权。界面中的流光光环、光谱拖尾与四角星芒动效设计**参考了 Gemini App 的视觉风格语言**，相关品牌与商标权益均归原权利人所有。

---

## 📄 License

Released under the [MIT License](LICENSE). Created by [Tohsaka_Siyi](https://github.com/wisiyia20010327-commits).
