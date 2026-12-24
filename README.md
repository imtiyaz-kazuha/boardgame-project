# Imtiboard Digital Playground 🎲

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Play%20Now-38bdf8?style=for-the-badge&logo=google-chrome&logoColor=white)](https://imtiyaz-kazuha.github.io/boardgame-project/home/)
[![GitHub Pages](https://img.shields.io/badge/Hosted%20on-GitHub%20Pages-22c55e?style=for-the-badge&logo=github&logoColor=white)](https://imtiyaz-kazuha.github.io/boardgame-project/home/)
[![WebRTC](https://img.shields.io/badge/Multiplayer-PeerJS%20WebRTC-f59e0b?style=for-the-badge&logo=webrtc&logoColor=white)](https://peerjs.com/)
[![Built for Fun](https://img.shields.io/badge/Built%20by-Imtiyaz%20for%20Fun-a855f7?style=for-the-badge)](https://imtiyaz-kazuha.github.io/boardgame-project/home/)

> **A free, serverless, peer-to-peer web gaming portal designed for instant cross-device board game sessions with friends or smart autonomous AI bots.**

---

## 🌟 Key Architecture & Highlights

* **100% Serverless & Zero Cost:** Runs entirely client-side on GitHub Pages. No backend hosting, database bills, or monthly subscription fees.
* **Direct WebRTC P2P Multiplayer:** Browser-to-browser data sync using PeerJS. Host a match, send a quick room link or code, and play without logging in.
* **Smart Autonomous AI Bots:** Every game features solo play against intelligent heuristic/BFS tactical bots that automatically backfill vacant multiplayer seats.
* **Tactile Glassmorphism UI:** Built with sleek neo-dark cyberpunk aesthetics, Canvas particle explosions, sound synthesis via Web Audio API, and full touch-first responsive design for mobile, tablet, and desktop.
* **No Downloads or Installs:** Instant play directly inside any modern browser (Chrome, Edge, Safari, Firefox).

---

## 🎮 Playable Games Roster

| Game | Theme / Genre | Players | Mode | Highlights |
| :--- | :--- | :---: | :---: | :--- |
| **🏛️ Civis: Dawn of Empires** | Hex Empire Builder (Catan + Civ vibe) | 2–4 | Solo vs AI / P2P | 19 hex lands, 5 goods, roads, settlements, cities, Wonders, longest route bonus, market trade, and AI rivals. First to 8 Victory Points wins. |
| **🚂 Connect 4 America** | Transcontinental Network Strategy | 2 | Solo vs AI / P2P | Interactive GPS relief map across 20 US hubs, BFS quest pathfinding, dynamic 3:5:4:1 card draw odds, and `< 2` remaining routes end trigger. |
| **💎 Realm of Legend (Splendor)** | Anime Engine Builder | 2 | Solo vs Athena AI / P2P | Collect gem mana, recruit anime champions across 3 tiers, gain noble patronage, and race to 15 prestige points. |
| **⚪⚫ Go (Baduk / Weiqi)** | Classic Territory Strategy | 2 | P2P | Japanese rules with 6.5 komi, 9x9 / 13x13 / 19x19 boards, byo-yomi clocks, undo, replay, and match archives. |
| **🎲 Ludo Royale** | Classic Parchisi / Token Race | 2–4 | Solo vs AI / P2P | 52-tile interactive board, bonus rolls on 6, token capture knockouts, safe zones, and smooth 3D dice physics. |
| **👑 Coup: Syndicate** | Political Bluffing & Deception | 2–6 | Solo vs AI / P2P | Circular neon table, 10s challenge timers, assassination shields, Ambassador exchanges, and unblockable coups. |
| **🕵️ Dancing Criminal**<br>*(Hannin wa Odoru)* | Social Deduction & Card Dancing | 3–6 | Solo vs AI / P2P | Unique comic art, physical card flight animations, K-9 sniff picker, Alibi bluffs, and sudden escape finishes! |
| **💎 Heist Royale: Bank Vault** | Simultaneous Bluffing | 3–6 | Solo vs AI / P2P | Secret action selection, greed collisions, EMP and SWAT sabotage; first to bank 15 Gold wins. |
| **⚡ Buzzer Clash: Trivia Duel** | Live Trivia Buzzer | 2 | Solo vs Bot / P2P | First-to-buzz questions, 15s timer, and a 5s steal window on wrong answers. |
| **🌌 Stellar Dominion** | 4X Galactic Empires | 2–4 | Solo vs AI / P2P | Cinematic hex star map with fog of war, colony building, vector fleets, combat, 4-tier tech tree and auto quality scaling for weak devices. |
| **🏎️ Imti Corsa GT** | 3D GT3 Racing Simulator | 1 | Solo vs AI | Three.js racing sim with slip angles, G-force telemetry, ERS, DRS, damage physics, and touch controls. *(Non-board game area.)* |

---

### Detailed Game Overviews

### 0. 🏛️ Civis: Dawn of Empires (`/civis/`)
* **Genre:** Hex empire-builder with a civilization-age theme
* **Objective:** Reach **8 Victory Points** first. Settle hex lands, harvest grain, timber, brick, ore and crystal, build roads, cities and Wonders.
* **Highlights:** Painted Civ-style terrain board (grasslands with field patches, forests, rolling hills, snowy mountains, mana crystals, dunes, ocean coast), bronze number tokens, dirt roads and little houses/castles per player. Tap-to-build glowing spots, drag/pinch map controls, market trade (3→1), raid on rolling 7, longest route bonus (+2 VP), AI empires that fill empty seats, and full P2P rooms via the shared MultiPeerEngine. Auto quality levels keep phones fast.

### 1. 🕵️ Dancing Criminal (`/criminaldance/`)
* **Inspiration:** *Hannin wa Odoru (The Criminal Dances)*
* **Objective:** Pass cards and deduce who holds the secret Criminal card.
  * **🦹 Criminal Victory:** Play the Criminal as your **very last card** to escape and win with your secret Accomplice!
  * **👮 Detective Victory:** Accuse the Criminal holder with the **Detective**, question with the **Police Inspector**, or sniff them out with the **Police Dog (K-9)**!
* **Highlights:** Unique fictional comic illustrations on every single card, custom frosted-glass text overlays, full card flight trajectory animations with spark trails, and zero intrusive popups.

### 2. 👑 Coup: Syndicate (`/coup/`)
* **Inspiration:** *Coup (Indie Boards & Cards)*
* **Objective:** Eliminate the influence of rival agents and be the last player standing with secret cards.
* **Roles:** 👑 Duke, 🗡️ Assassin, 📜 Captain, 🛡️ Contessa, 🔍 Ambassador.
* **Highlights:** 10-second reaction timers with fast-pass auto-advance, bluff probability AI heuristics, interactive seat badges, and canvas coin/slash VFX.

### 3. 🚂 Connect 4 America (`/connect4america/`)
* **Inspiration:** *Ticket to Ride meets Catan*
* **Objective:** Build an interstate transit network spanning 20 US hub cities across 17 distinct states and districts using train, highway, and aerial flight corridors.
* **Highlights:** Real Haversine geographic distance scoring ($\approx 1\text{ pt per } 80\text{ km}$), 12 shared cross-country bounty quests, balanced `3:5:4:1` card draw odds, and custom victory confetti modals.

### 4. 🎲 Ludo Royale (`/ludo/`)
* **Inspiration:** *Classic Parchisi / Ludo*
* **Objective:** Navigate all 4 colored tokens around the 52-tile circuit and down your home runway into the center pocket.
* **Highlights:** Bonus rolls on 6, token knockback captures, protective star safe zones, and automatic bot takeovers.

### 5. 💎 Realm of Legend (`/splendor/`)
* **Inspiration:** *Splendor*
* **Objective:** Collect gem mana, recruit anime champions across 3 tiers, and race to 15 prestige points.
* **Highlights:** Prebuilt bundle, solo vs Athena AI or P2P.

### 6. ⚪⚫ Go (`/go/`)
* **Inspiration:** *Go / Baduk / Weiqi (Japanese rules)*
* **Objective:** Surround territory and capture stones. 6.5 komi for White.
* **Highlights:** 9x9, 13x13, and 19x19 boards, byo-yomi clocks, undo, replay, match archives, and a P2P invite link. Scoring has a separate test file (`go/test-scoring.js`).

### 7. 💎 Heist Royale: Bank Vault (`/heistroyale/`)
* **Genre:** Original simultaneous blind-action game
* **Objective:** Pick a secret action each round — crack safes, EMP the room, or call SWAT on rivals. First to bank 15 Gold wins.

### 8. ⚡ Buzzer Clash: Trivia Duel (`/trivia/`)
* **Genre:** Live 1v1 trivia
* **Objective:** Buzz in first to answer. A wrong answer opens a 5-second steal window for the other player.
* **Highlights:** Solo vs a bot of chosen difficulty, or P2P duel.

### 9. 🌌 Stellar Dominion (`/stellar/`)
* **Genre:** Turn-based 4X hex strategy. 3 Action Points per turn, 4 empires, 30 rounds.
* **Highlights:** Canvas 2D cinematic renderer (parallax starfield, nebula, procedural planets with rings, rotating galactic core, vector ships with engine trails, combat bursts, fog of war). Automatic quality levels (high / medium / low) pick by device and step down if FPS drops. Unlocks the Galactic Nexus tech for an instant win.
* **Structure:** Rules (`rules.js`), hex math (`hex-engine.js`), bot AI (`bot-ai.js`), UI + renderer (`game.js`), and a test runner (`test-runner.js`).

### 10. 🏎️ Imti Corsa GT (`/racing/`)
* **Genre:** 3D GT3 racing simulator (in the "Non-Board Game Area" on the hub).
* **Highlights:** Three.js graphics, garage/tracks, tire slip, lateral G-force telemetry, ERS battery, DRS, barrier damage, AI opponents, GP weekend mode, and mobile touch controls.

---

## 🛠️ Tech Stack & Implementation

```
┌────────────────────────────────────────────────────────┐
│                    Web Browser                         │
│  HTML5 + CSS3 Variables + Vanilla ES6 Modules          │
├────────────────────────┬───────────────────────────────┤
│    Graphics & Audio    │         Multiplayer           │
│  • HTML5 Canvas VFX    │  • PeerJS (WebRTC DataChannel)│
│  • Web Audio API Synth │  • MultiPeer Mesh Engine      │
│  • Leaflet.js Mapping  │  • Zero Server Backend        │
└────────────────────────┴───────────────────────────────┘
```

* **Frontend:** Clean Vanilla JavaScript (ES6+), semantic HTML5, and responsive CSS (zero heavy front-end frameworks like React/Angular needed for ultra-fast load times).
* **Multiplayer Engine:** Custom-built [`multi-peer-engine.js`](file:///c:/Users/Asus/Downloads/Digital boardgame proj/shared/multi-peer-engine.js) wrapping WebRTC PeerJS to orchestrate real-time host/client room synchronization.
* **Map Engine:** Leaflet.js rendering OpenStreetMap and Esri World Physical Shaded Relief tiles.
* **3D Engine:** Three.js (r128 via CDN) for the Imti Corsa GT racing simulator.
* **Sound & FX:** Procedurally generated sound effects synthesized in real-time via Web Audio API oscillators (no bulky audio files to download).

---

## 🚀 Local Development & Testing

Want to test or run the project locally?

1. **Clone the repository:**
   ```bash
   git clone https://github.com/imtiyaz-kazuha/boardgame-project.git
   cd boardgame-project
   ```

2. **Serve with any local static HTTP server:**
   ```bash
   # Using Python 3
   python -m http.server 8000

   # Or using Node.js npx
   npx serve .
   ```

3. **Open in browser:**
   Navigate to `http://localhost:8000/home/` in your browser.

---

## 📜 License & Credits

* **Author:** Built by **Imtiyaz** for pure fun! 🚀
* **Hosting:** Deployed via **GitHub Pages**.
* **License:** Open source under the [MIT License](LICENSE).
