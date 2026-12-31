# Museum audio guides and visitor maps · BRTMap

Visitors can find a stop on the map. With recordings and positioning in place, they can hear a guide as they approach an exhibit.

**[Explore the visitor map](https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/indoor-audio-guide/index.html)** · **[Discuss audio guides on WeChat](#contact)** · [Integration](#setup) · [简体中文](README.md)

| Scan for mobile | Try it |
| :---: | :---: |
| <a href="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/indoor-audio-guide/index.html"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/assets/indoor-audio-guide/docs/readme/qr/indoor-audio-guide.png" width="148" alt="Scan to open Indoor audio guide"></a> | Search for 观鸟屋 (bird hide) to locate it. Automatic playback needs audio, floor and distance settings. Bluetooth triggers also need on-site beacons and a compatible device. |

**Selected BrightBeacon partners** · [More partners](https://brtbeacon.cn/next/about#partners)

<table>
  <tr>
    <td align="center" width="25%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/assets/indoor-audio-guide/docs/readme/partners/brand-41.png" width="110" alt="Chengdu Cultural Center"></td>
    <td align="center" width="25%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/assets/indoor-audio-guide/docs/readme/partners/brand-05.jpg" width="106" alt="OCT"></td>
    <td align="center" width="25%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/assets/indoor-audio-guide/docs/readme/partners/brand-42.png" width="110" alt="South China Book Festival"></td>
    <td align="center" width="25%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/assets/indoor-audio-guide/docs/readme/partners/xian-olympic.png" width="110" alt="Xi’an Olympic Sports Center"></td>
  </tr>
</table>

[BrightBeacon](https://brtbeacon.cn/next/about) · [Visitor navigation](https://brtbeacon.cn/next/solution/scenic) · [All 9 demos](https://github.com/BRTMap/indoor-map-examples/blob/main/README.en.md#demos)

## What triggers playback?

Museums and attractions can trigger playback by floor and distance or use Bluetooth Low Energy (BLE) beacons.

## How does the audio guide avoid playing the wrong exhibit?

The [proximity logic](src/brtmap/map/follow-guide.js) filters stops by floor before comparing distances. When another stop becomes the closest while audio is playing, it must stay closest for five seconds before the guide switches tracks.

The [guide controls](src/views/map/components/FollowGuide.vue) apply a 30-second cooldown to the same stop. Beacon events require on-site beacons and a compatible device environment.

<a name="setup"></a>

## Use your own venue

Verify your building ID and map token in the [BRT Open Platform](https://open.brtmap.com) under 建筑与地图 → 建筑管理.

[Map API](https://help.brtmap.com/docs/js/brtmap/BRTMAP.html) · [Positioning](https://help.brtmap.com/docs/js/brtloc/BRTLOC.html) · [SDK playground](https://help.brtmap.com/online-example-threejs/index.html) · [BrightBeacon](https://brtbeacon.cn/)

If you need a project configuration, try the live demo or [request evaluation access](#contact).

## Run locally

Use Node.js 22 and npm.

```sh
npm ci
npm run dev
```

Run `npm run build` in the app directory to generate `dist/` and `npm run preview` to preview the build.

## Source guide

| Source | What to look for |
| --- | --- |
| [src/api/modules/guide.js](src/api/modules/guide.js) | Fetch and cache stops and report playback events. |
| [src/brtmap/map/follow-guide.js](src/brtmap/map/follow-guide.js) | Trace floor checks, proximity, beacon matching and delayed switching. |
| [src/views/map/components/FollowGuide.vue](src/views/map/components/FollowGuide.vue) | Inspect the on-map tour controls. |
| [src/modules/guide-audio.js](src/modules/guide-audio.js) | Inspect URL resolution, player setup and playback state. |

## Contact

For indoor mapping, multi-floor routing or on-site positioning, email [cloud@brtbeacon.com](mailto:cloud@brtbeacon.com) or scan the QR code below to add us on WeChat. In your friend request, include **BRTMap + project type**, for example, “BRTMap exhibition guide”.

<img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/assets/indoor-audio-guide/docs/readme/wechat.png" alt="Scan to add us on WeChat" width="240" />

## Usage and licensing

The original sample application code in this repository is licensed under the [Apache License 2.0](LICENSE). You may use, modify and distribute it, including in commercial projects, subject to the license. When redistributing the code, include a copy of the license, mark modified files and retain applicable notices as required by Section 4. See [NOTICE](NOTICE) for attribution.

This license covers only the original sample code. Check the terms for other resources separately.

- The BRTMap mapping, positioning and navigation SDKs, building maps, point of interest (POI) data and online services have separate terms. Use your own authorized API keys and access tokens for deployment.
- BRTMap and other brand names, trademarks and logos belong to their respective owners. Follow the applicable trademark rules when using them.
- Assets such as images, videos and fonts, as well as third-party dependencies, are subject to their own licenses.
