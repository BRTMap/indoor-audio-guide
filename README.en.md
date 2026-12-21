# BRT · Location-based indoor audio tours for museums and galleries

[简体中文](README.md) · English　/　Main repository · [Indoor maps and navigation](https://github.com/Nanyou9/indoor-map/blob/main/README.en.md)

**Live demo**　[Indoor audio guide](https://brtmap.com/workspace/users/jianhaoyu-ai/indoor-audio-guide/index.html)

This BRT Vue 3 example demonstrates a self-guided museum or gallery tour. The map marks stops, evaluates floor, position or Bluetooth beacon events and keeps the active stop in sync with audio playback.

## How it works

Check stops and audio assets first. Test position and beacon events separately to distinguish content errors from on-site triggering problems.

| Source | What to look for |
| --- | --- |
| [src/api/modules/guide.js](src/api/modules/guide.js) | Fetch and cache stops and report playback events. |
| [src/brtmap/map/follow-guide.js](src/brtmap/map/follow-guide.js) | Trace floor checks, proximity, beacon matching and delayed switching. |
| [src/views/map/components/FollowGuide.vue](src/views/map/components/FollowGuide.vue) | Inspect the on-map tour controls. |
| [src/modules/guide-audio.js](src/modules/guide-audio.js) | Inspect URL resolution, player setup and playback state. |

## Run locally

### Data and publication

This source distribution excludes deployment data. Supply authorized JSON files under `public/local-data/` in each app before running. The code builds without data, but maps require it.

- `project.json` contains `code: 0`, `result.building`, `result.applications` and `result.functions`. Set the top-level `productApiOrigin` to the authorized HTTPS origin without a path or trailing slash.
- `responses.json` maps non-product paths to saved responses such as categories and search terms.
- `places.json` includes the `all` POI array and grouped lists.

Optional site artwork and settings can be exported from `src/site.local.js`. Keep server secrets out of browser code. Development and preview bind to loopback by default. **The browser and local builds can access deployment data and artwork. Do not distribute the working tree or dist.** Use separately cleared demo data and restricted browser credentials for public hosting.

Use Node.js 22 and npm. The Vue 3 app reads a local project snapshot. No project signature is required.

Retrieve project metadata privately using your authorized signature. Remove signatures and account fields before saving it. Edit `result.name` and `result.nameEn` locally. The browser reads `project.json` without transmitting a project signature.

> Product information, system settings and other product-ID requests use the online service with no snapshot fallback. Main product IDs come from `applications`, and feature IDs such as parking come from `functions`. POI search and categories stay local. The map SDK and basemap require connectivity. Use only authorized test data.

[`src/config.js`](src/config.js) · [`public/config.js`](public/config.js)

```sh
npm ci
npm run dev
```

Open the URL printed by Vite. In the same directory as `package.json`, run `npm run build` to generate `dist/`, then `npm run preview` to preview it.

## Try it

Pick two stops with distinct tracks and walk between them on a supported device. Compare the highlighted marker, track and timing. Repeat at a similar position on another floor.

## Frequently asked questions

### Why might playback take time near a stop?

The default radius is `6` unless the stop supplies `radius`. The switch delay is `5000` ms. Also check floor matching, playback guards, the audio URL and browser playback permissions.

### Will opening the page automatically provide beacon events?

The device and runtime must supply beacon events. The code matches `major_minor` and requires `rssi > -72`. Verify this filter under actual venue conditions.

## Related examples

| Example | What you can learn |
| --- | --- |
| [Exhibition wayfinding](https://github.com/Nanyou9/exhibition-indoor-map/blob/main/README.en.md) | Compare mobile booth search with the kiosk hall directory |
| [Hospital wayfinding](https://github.com/Nanyou9/hospital-indoor-navigation/blob/main/README.en.md) | Filter departments by floor and open a clinic on the map |

## Usage and licensing

This repository contains front-end examples that depend on BRT services. Confirm permissions for the source, SDK, maps and content before reuse or distribution. Remove customer identifiers and unauthorized signatures from public configuration and screenshots.
