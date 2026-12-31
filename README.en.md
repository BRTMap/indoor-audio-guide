# Museum audio guides and location-based playback with BRTMap

[简体中文](README.md) · [All demos](https://github.com/BRTMap/indoor-map-examples/blob/main/README.en.md#demos) · [Integration](#setup) · [Contact](#contact)

**Visitors can hear a story as they approach an exhibit.** This Vue 3 audio guide for museums, galleries and visitor attractions uses indoor positioning to select a recording by floor and distance. After visitors enable the guide, proximity or a Bluetooth Low Energy (BLE) beacon can trigger automatic playback.

[智石科技 (BRT)](https://brtbeacon.cn/next/about) develops indoor mapping, positioning and navigation tools. Explore [BRT visitor navigation](https://brtbeacon.cn/next/solution/scenic).

**[Open mobile demo](https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/indoor-audio-guide/index.html)**

Search for 观鸟屋 (bird hide) to locate a stop. Automatic audio playback requires configured recordings, floors and trigger radii. Bluetooth triggers require on-site beacons and a compatible device.

## Live demo

<p align="center">
  <strong>Mobile web app</strong><br>
  <a href="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/indoor-audio-guide/index.html"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/assets/indoor-audio-guide/docs/readme/qr/indoor-audio-guide.png" width="212" alt="Scan to open Indoor audio guide"></a><br>
  <a href="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/indoor-audio-guide/index.html">https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/indoor-audio-guide/index.html</a>
</p>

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

<details>
<summary>BrightBeacon partners</summary>

<table>
  <tr>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/assets/indoor-audio-guide/docs/readme/partners/brand-01.png" width="72" alt="China Resources"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/assets/indoor-audio-guide/docs/readme/partners/brand-02.jpg" width="110" alt="Intime Department Store"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/assets/indoor-audio-guide/docs/readme/partners/brand-03.jpg" width="110" alt="Wanda Plaza"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/assets/indoor-audio-guide/docs/readme/partners/brand-04.jpg" width="76" alt="Outlet"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/assets/indoor-audio-guide/docs/readme/partners/brand-05.jpg" width="106" alt="OCT"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/assets/indoor-audio-guide/docs/readme/partners/brand-06.jpg" width="110" alt="Guangzhou International Medicine Port"></td>
  </tr>
  <tr>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/assets/indoor-audio-guide/docs/readme/partners/onepark.png" width="110" alt="OnePark"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/assets/indoor-audio-guide/docs/readme/partners/brand-08.jpg" width="96" alt="Joy City"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/assets/indoor-audio-guide/docs/readme/partners/brand-09.jpg" width="110" alt="Vanke"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/assets/indoor-audio-guide/docs/readme/partners/brand-10.jpg" width="88" alt="HaiYa Mega Mall"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/assets/indoor-audio-guide/docs/readme/partners/brand-11.jpg" width="110" alt="The MixC"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/assets/indoor-audio-guide/docs/readme/partners/brand-12.png" width="53" alt="Uniwalk"></td>
  </tr>
  <tr>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/assets/indoor-audio-guide/docs/readme/partners/brand-13.jpg" width="103" alt="Little Socium"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/assets/indoor-audio-guide/docs/readme/partners/brand-14.jpg" width="107" alt="S Square"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/assets/indoor-audio-guide/docs/readme/partners/brand-15.jpg" width="54" alt="China South City"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/assets/indoor-audio-guide/docs/readme/partners/brand-16.jpg" width="110" alt="Doowin"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/assets/indoor-audio-guide/docs/readme/partners/brand-17.jpg" width="70" alt="C&amp;D Group"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/assets/indoor-audio-guide/docs/readme/partners/brand-18.jpg" width="95" alt="V city"></td>
  </tr>
  <tr>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/assets/indoor-audio-guide/docs/readme/partners/brand-19.jpg" width="72" alt="Hangzhou Tower 501"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/assets/indoor-audio-guide/docs/readme/partners/brand-20.jpg" width="110" alt="Hometown"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/assets/indoor-audio-guide/docs/readme/partners/brand-21.png" width="91" alt="Yiwu International Trade Market"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/assets/indoor-audio-guide/docs/readme/partners/brand-22.jpg" width="91" alt="Sun Hung Kai Properties"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/assets/indoor-audio-guide/docs/readme/partners/brand-23.png" width="110" alt="Times Square"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/assets/indoor-audio-guide/docs/readme/partners/brand-24.png" width="91" alt="Guangzhou Railway Group"></td>
  </tr>
  <tr>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/assets/indoor-audio-guide/docs/readme/partners/shanghai-metro.png" width="91" alt="Shanghai Metro"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/assets/indoor-audio-guide/docs/readme/partners/brand-26.png" width="93" alt="Haikou Meilan International Airport"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/assets/indoor-audio-guide/docs/readme/partners/brand-27.png" width="58" alt="Qingdao Jiaodong International Airport"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/assets/indoor-audio-guide/docs/readme/partners/brand-28.png" width="91" alt="Changsha Huanghua International Airport"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/assets/indoor-audio-guide/docs/readme/partners/shenzhen-metro.png" width="110" alt="Shenzhen Metro"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/assets/indoor-audio-guide/docs/readme/partners/brand-30.png" width="91" alt="China Academy of Railway Sciences"></td>
  </tr>
  <tr>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/assets/indoor-audio-guide/docs/readme/partners/brand-31.png" width="109" alt="Chengdu Railway Bureau"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/assets/indoor-audio-guide/docs/readme/partners/nanning-airport.png" width="110" alt="Nanning Wuxu International Airport"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/assets/indoor-audio-guide/docs/readme/partners/brand-33.jpg" width="110" alt="Wuhan Railway Bureau"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/assets/indoor-audio-guide/docs/readme/partners/brand-34.png" width="110" alt="Jinke Zhihuigu"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/assets/indoor-audio-guide/docs/readme/partners/brand-35.jpg" width="91" alt="Singapore Changi Airport"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/assets/indoor-audio-guide/docs/readme/partners/brand-36.png" width="110" alt="Cloud Park"></td>
  </tr>
  <tr>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/assets/indoor-audio-guide/docs/readme/partners/xian-olympic.png" width="110" alt="Xi’an Olympic Sports Center"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/assets/indoor-audio-guide/docs/readme/partners/brand-38.png" width="110" alt="Yantai Bajiaowan International Convention and Exhibition Center"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/assets/indoor-audio-guide/docs/readme/partners/brand-39.png" width="110" alt="CHINAPLAS 2023"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/assets/indoor-audio-guide/docs/readme/partners/shenzhen-world.png" width="110" alt="Shenzhen World Exhibition and Convention Center"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/assets/indoor-audio-guide/docs/readme/partners/brand-41.png" width="110" alt="Chengdu Cultural Center"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/assets/indoor-audio-guide/docs/readme/partners/brand-42.png" width="110" alt="South China Book Festival"></td>
  </tr>
  <tr>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/assets/indoor-audio-guide/docs/readme/partners/brand-43.png" width="110" alt="Central Hospital of Jinzhou"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/assets/indoor-audio-guide/docs/readme/partners/brand-44.png" width="110" alt="Mianyang Central Hospital"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/assets/indoor-audio-guide/docs/readme/partners/brand-45.png" width="110" alt="The First Hospital of Lanzhou University"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/assets/indoor-audio-guide/docs/readme/partners/brand-46.png" width="110" alt="Hunan Cancer Hospital"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/assets/indoor-audio-guide/docs/readme/partners/jinan-hospital.png" width="110" alt="Jinan Central Hospital"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/assets/indoor-audio-guide/docs/readme/partners/brand-48.png" width="110" alt="Cangnan County People’s Hospital"></td>
  </tr>
  <tr>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/assets/indoor-audio-guide/docs/readme/partners/brand-49.png" width="110" alt="Shidong Hospital, Yangpu, Shanghai"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/assets/indoor-audio-guide/docs/readme/partners/brand-50.png" width="110" alt="Haining Hospital of Traditional Chinese Medicine"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/assets/indoor-audio-guide/docs/readme/partners/brand-51.png" width="110" alt="Tiantai County People’s Hospital"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/assets/indoor-audio-guide/docs/readme/partners/brand-52.png" width="110" alt="Yulin Rehabilitation Hospital"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/assets/indoor-audio-guide/docs/readme/partners/brand-53.png" width="110" alt="Zhoushan Hospital"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/assets/indoor-audio-guide/docs/readme/partners/brand-54.png" width="110" alt="Yangpu Hospital of Traditional Chinese Medicine, Shanghai"></td>
  </tr>
  <tr>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/assets/indoor-audio-guide/docs/readme/partners/brand-55.png" width="110" alt="Dongsheng District People’s Hospital"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/assets/indoor-audio-guide/docs/readme/partners/brand-56.png" width="110" alt="Anhui No. 2 Provincial People’s Hospital"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/assets/indoor-audio-guide/docs/readme/partners/brand-57.png" width="110" alt="Y-SOFT"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/assets/indoor-audio-guide/docs/readme/partners/brand-58.jpg" width="91" alt="Smart Heart"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/assets/indoor-audio-guide/docs/readme/partners/brand-59.png" width="102" alt="City University of Hong Kong"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/assets/indoor-audio-guide/docs/readme/partners/brand-60.png" width="76" alt="The Hong Kong Polytechnic University"></td>
  </tr>
  <tr>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/assets/indoor-audio-guide/docs/readme/partners/tongji.png" width="110" alt="Tongji University"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/assets/indoor-audio-guide/docs/readme/partners/brand-62.png" width="110" alt="Infinitus"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/assets/indoor-audio-guide/docs/readme/partners/brand-63.png" width="110" alt="Keytop"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/assets/indoor-audio-guide/docs/readme/partners/brand-64.png" width="93" alt="Hikvision"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/assets/indoor-audio-guide/docs/readme/partners/brand-65.png" width="91" alt="HC360"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/assets/indoor-audio-guide/docs/readme/partners/brand-66.png" width="91" alt="NVC Lighting"></td>
  </tr>
  <tr>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/assets/indoor-audio-guide/docs/readme/partners/brand-67.png" width="110" alt="AKE"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/assets/indoor-audio-guide/docs/readme/partners/brand-68.png" width="110" alt="Fujica"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/assets/indoor-audio-guide/docs/readme/partners/brand-69.png" width="91" alt="Gree"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/assets/indoor-audio-guide/docs/readme/partners/brand-70.png" width="96" alt="Boosted Goal"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/assets/indoor-audio-guide/docs/readme/partners/brand-71.png" width="91" alt="Dahua"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/assets/indoor-audio-guide/docs/readme/partners/brand-72.png" width="91" alt="PwC"></td>
  </tr>
  <tr>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/assets/indoor-audio-guide/docs/readme/partners/brand-73.png" width="91" alt="Reformer"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/assets/indoor-audio-guide/docs/readme/partners/brand-74.jpg" width="91" alt="Huawei"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/assets/indoor-audio-guide/docs/readme/partners/baidu.png" width="80" alt="Baidu"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/assets/indoor-audio-guide/docs/readme/partners/china-telecom.png" width="110" alt="China Telecom"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/assets/indoor-audio-guide/docs/readme/partners/brand-77.png" width="110" alt="China Unicom"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/assets/indoor-audio-guide/docs/readme/partners/alibaba.png" width="91" alt="Alibaba"></td>
  </tr>
</table>

[Partners on the BRT website](https://brtbeacon.cn/next/about#partners)

</details>
