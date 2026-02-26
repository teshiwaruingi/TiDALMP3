# lossless-ui

High-fidelity music streaming UI built with SvelteKit and Tailwind.

> [!important]
> I am beginning to retire `tidal-ui` in favour of newer projects such as [Monochrome](https://monochrome.tf) - and will have the repo archived by the end of this month. music.binimum.org will begin to redirect to tidal.squid.wtf over the course of February 2026. Thanks to everybody who used the website for showing so much support - it really means a lot. For clarification - the API will still be maintained into the forseeable future.

> [!important]
> Your reminder that music piracy is *illegal* in most countries and this tool is for use by people with an active Tidal account for educational purposes.

## See a list of instances of APIs and frontends [here](https://github.com/SamidyFR/monochrome/blob/main/INSTANCES.md).

## API + API docs are [here](https://github.com/uimaxbai/hifi-api)

## Features

- It works (kinda)
- Downloads in FLAC up to 24-bit/192kHz
- Optional FLAC → MP3 conversion (320 kbps, via in-browser FFmpeg)
- Optional AAC → MP3 conversion for lossy downloads

## Quick Start (Local)

1. Copy `.env.example` to `.env` and fill in any values you need (Redis is deprecated — leave those blank).

2. Install dependencies and start the dev server:

   ```bash
   npm install
   npm run dev
   ```

3. Visit <http://localhost:5173> (or whichever port Vite assigns).

For a full setup guide (Windows / macOS / Linux), production builds, environment variables, and troubleshooting, see **[LOCAL_SETUP.md](LOCAL_SETUP.md)**.

## Development Notes

- Redis for this project has been **deprecated**. Don't use it.
- Some requests are proxied through the first-party SvelteKit route at `/api/proxy` so the browser can call the API without CORS errors.
- Cached responses are stored only for safe GET requests without `Authorization`, `Cookie`, or `Range` headers. Responses larger than `REDIS_CACHE_MAX_BODY_BYTES`, non-text/JSON payloads, 4xx/5xx statuses, and responses with `Cache-Control: no-store|private` are never cached.
- Install dependencies with `npm install` after updating `package.json`.

## Todo
# TiDALMP3
