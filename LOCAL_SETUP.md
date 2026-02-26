# Local Setup Guide

Run tidal-ui locally without Docker.

## Prerequisites

| Requirement | Version |
|---|---|
| **Node.js** | ≥ 20 LTS |
| **npm** | ≥ 9 (ships with Node 20+) |

### Install Node.js

- **macOS**: `brew install node@20`
- **Windows**: [Download installer](https://nodejs.org/) or `winget install OpenJS.NodeJS.LTS`
- **Linux (Ubuntu/Debian)**:
  ```bash
  curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
  sudo apt-get install -y nodejs
  ```

Verify: `node -v && npm -v`

---

## Quick Start

```bash
# 1. Clone the repo
git clone https://github.com/<your-fork>/tidal-ui.git
cd tidal-ui

# 2. Copy environment file
cp .env.example .env

# 3. Install dependencies
npm install

# 4. Start dev server
npm run dev
```

Open <http://localhost:5173>.

---

## Environment Variables

All variables are **optional**. Copy `.env.example` to `.env` and customise as needed.

| Variable | Description | Default |
|---|---|---|
| `TITLE` | UI header title | *(none)* |
| `SLOGAN` | Tagline below title | *(none)* |
| `PORT` | Server port | `5173` (dev), `3000` (prod) |
| `REDIS_*` | Redis cache settings | **Deprecated** — leave blank |

> **Note**: Redis caching is deprecated. The app works fully without it.

---

## Production Build

```bash
npm run build
node build          # or: PORT=3000 node build
```

The production server listens on `PORT` (default `3000`).

---

## MP3 Conversion

The app supports two optional browser-side conversions via **FFmpeg WASM** — no server-side tools needed:

| Setting | Quality levels | Output |
|---|---|---|
| **Convert AAC to MP3** | LOW, HIGH | 320 kbps CBR MP3 |
| **Convert FLAC to MP3** | LOSSLESS, HI_RES_LOSSLESS | 320 kbps CBR MP3 |

Enable either toggle under **Settings → Conversions** in the UI. Conversion runs entirely in the browser using `@ffmpeg/ffmpeg` (WASM).

---

## Useful Commands

| Command | Description |
|---|---|
| `npm run dev` | Start Vite dev server with hot reload |
| `npm run build` | Production build → `build/` |
| `npm run preview` | Preview production build locally |
| `npm run check` | TypeScript type checking |
| `npm run lint` | Run ESLint |
| `npm run format` | Format with Prettier |

---

## Troubleshooting

**`npm install` fails**
- Ensure Node.js ≥ 20: `node -v`
- Delete `node_modules` and `package-lock.json`, then retry.

**Port already in use**
- Change the port: `PORT=3001 npm run dev`

**TypeScript errors on first run**
- Run `npx svelte-kit sync` to generate the `.svelte-kit` directory and path aliases.

**CORS errors when calling the API**
- The app proxies API requests through `/api/proxy`. Ensure your API server is running and accessible.

**FFmpeg conversion hangs or crashes**
- FFmpeg WASM requires `SharedArrayBuffer`, which needs the page to be served with `Cross-Origin-Opener-Policy: same-origin` and `Cross-Origin-Embedder-Policy: require-corp` headers. The Vite dev server handles this automatically.
