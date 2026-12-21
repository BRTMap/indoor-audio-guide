[![BRT indoor and outdoor wayfinding at Xi’an Olympic Sports Center](docs/readme/cover.webp)](https://brtbeacon.cn/)

# BRT · Location-based audio guide

[简体中文](README.md) · English　/　Main repository · [Indoor maps and navigation](https://github.com/Nanyou9/indoor-map/blob/main/README.en.md)　·　[Official website](https://brtbeacon.cn/)

[智石科技 (BRT)](https://brtbeacon.cn/next/about) develops indoor mapping and positioning technology in Chongqing, China. Its maps help visitors find their way around malls, hospitals and exhibition halls. Venue operators can use the same maps to locate staff and equipment.

[BRT visitor navigation](https://brtbeacon.cn/next/solution/scenic) helps visitors orient themselves and explore a venue. This example adds audio stops to the map. The guide selects a recording based on the current floor, proximity to an exhibit or a Bluetooth beacon event.

## Live demo

<p align="center">
  <a href="https://brtmap.com/workspace/users/jianhaoyu-ai/indoor-audio-guide/index.html"><strong>Indoor audio guide</strong><br><img src="docs/readme/qr/indoor-audio-guide.png" width="212" alt="Scan to open Indoor audio guide"></a>
</p>

## Source guide

| Source | What to look for |
| --- | --- |
| [src/api/modules/guide.js](src/api/modules/guide.js) | Fetch and cache stops and report playback events. |
| [src/brtmap/map/follow-guide.js](src/brtmap/map/follow-guide.js) | Trace floor checks, proximity, beacon matching and delayed switching. |
| [src/views/map/components/FollowGuide.vue](src/views/map/components/FollowGuide.vue) | Inspect the on-map tour controls. |
| [src/modules/guide-audio.js](src/modules/guide-audio.js) | Inspect URL resolution, player setup and playback state. |

## Run locally

Use Node.js 22 and npm.

```sh
npm ci
npm run dev
```

Run `npm run build` in the app directory to generate `dist/` and `npm run preview` to preview the build.

## Related examples

| Example | What you can learn |
| --- | --- |
| [Exhibition wayfinding](https://github.com/Nanyou9/exhibition-indoor-map/blob/main/README.en.md) | Compare mobile booth search with the kiosk hall directory |
| [Hospital wayfinding](https://github.com/Nanyou9/hospital-indoor-navigation/blob/main/README.en.md) | Filter departments by floor and open a clinic on the map |

## Selected partners

<table>
  <tr>
    <td align="center" valign="middle" width="25%"><a href="https://brtbeacon.cn/next/about#partners"><img src="docs/readme/partners/onepark.png" width="132" alt="OnePark"></a></td>
    <td align="center" valign="middle" width="25%"><a href="https://brtbeacon.cn/next/about#partners"><img src="docs/readme/partners/shanghai-metro.png" width="102" alt="Shanghai Metro"></a></td>
    <td align="center" valign="middle" width="25%"><a href="https://brtbeacon.cn/next/about#partners"><img src="docs/readme/partners/shenzhen-metro.png" width="132" alt="Shenzhen Metro"></a></td>
    <td align="center" valign="middle" width="25%"><a href="https://brtbeacon.cn/next/about#partners"><img src="docs/readme/partners/nanning-airport.png" width="132" alt="Nanning Wuxu International Airport"></a></td>
  </tr>
  <tr>
    <td align="center" valign="middle" width="25%"><a href="https://brtbeacon.cn/next/about#partners"><img src="docs/readme/partners/xian-olympic.png" width="132" alt="Xi’an Olympic Sports Center"></a></td>
    <td align="center" valign="middle" width="25%"><a href="https://brtbeacon.cn/next/about#partners"><img src="docs/readme/partners/shenzhen-world.png" width="132" alt="Shenzhen World Exhibition and Convention Center"></a></td>
    <td align="center" valign="middle" width="25%"><a href="https://brtbeacon.cn/next/about#partners"><img src="docs/readme/partners/jinan-hospital.png" width="132" alt="Jinan Central Hospital"></a></td>
    <td align="center" valign="middle" width="25%"><a href="https://brtbeacon.cn/next/about#partners"><img src="docs/readme/partners/tongji.png" width="105" alt="Tongji University"></a></td>
  </tr>
  <tr>
    <td align="center" valign="middle" width="25%"><a href="https://brtbeacon.cn/next/about#partners"><img src="docs/readme/partners/baidu.png" width="98" alt="Baidu"></a></td>
    <td align="center" valign="middle" width="25%"><a href="https://brtbeacon.cn/next/about#partners"><img src="docs/readme/partners/china-telecom.png" width="114" alt="China Telecom"></a></td>
    <td align="center" valign="middle" width="25%"><a href="https://brtbeacon.cn/next/about#partners"><img src="docs/readme/partners/alibaba.png" width="114" alt="Alibaba"></a></td>
    <td align="center" valign="middle" width="25%"><a href="https://brtbeacon.cn/next/about#partners"><img src="docs/readme/partners/wechat.png" width="114" alt="WeChat"></a></td>
  </tr>
</table>

[View the full partner list on the BRT website](https://brtbeacon.cn/next/about#partners)

## Usage and licensing

This example uses BRT services. Check the permissions for the source code, SDK, maps and images before reuse or redistribution. Brand marks belong to their respective owners.
