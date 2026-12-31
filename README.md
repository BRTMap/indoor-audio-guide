# 文旅语音导览与景区地图 · BRTMap

游客可以在地图上查找景点。场馆配置好讲解音频和定位服务后，游客走近展品即可听到对应讲解。

**[体验景区地图](https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/indoor-audio-guide/index.html)** · **[微信咨询语音导览部署](#联系方式)** · [接入说明](#setup) · [English](README.en.md)

| 扫码体验手机端 | 试一试 |
| :---: | :---: |
| <a href="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/indoor-audio-guide/index.html"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/assets/indoor-audio-guide/docs/readme/qr/indoor-audio-guide.png" width="148" alt="文旅语音导览体验二维码"></a> | 搜索「观鸟屋」，查看景点位置。随行讲解需要配置音频、楼层和触发范围，蓝牙触发还需要现场信标和兼容设备。 |

**智石科技 · 部分合作品牌** · [查看更多合作品牌](https://brtbeacon.cn/next/about#partners)

<table>
  <tr>
    <td align="center" width="25%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/assets/indoor-audio-guide/docs/readme/partners/brand-41.png" width="110" alt="成都市文化馆"></td>
    <td align="center" width="25%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/assets/indoor-audio-guide/docs/readme/partners/brand-05.jpg" width="106" alt="华侨城"></td>
    <td align="center" width="25%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/assets/indoor-audio-guide/docs/readme/partners/brand-42.png" width="110" alt="南国书香节"></td>
    <td align="center" width="25%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/assets/indoor-audio-guide/docs/readme/partners/xian-olympic.png" width="110" alt="西安奥体中心"></td>
  </tr>
</table>

[智石科技](https://brtbeacon.cn/next/about) · [智慧景区方案](https://brtbeacon.cn/next/solution/scenic) · [全部 9 个示例](https://github.com/BRTMap/indoor-map-examples#demos)

## 随行讲解如何触发？

博物馆与景区可按展品所在楼层和游客距离触发讲解，也可以通过蓝牙信标（BLE Beacon）触发。

## 文旅自动播放讲解如何避免串层和重复播放？

[讲解点匹配逻辑](src/brtmap/map/follow-guide.js)先筛选当前楼层的讲解点，再比较距离。进入触发范围后，播放器可自动开始讲解。播放中经过相邻展品时，新讲解点需连续 5 秒保持最近才会切换。

[随行讲解控件](src/views/map/components/FollowGuide.vue)为同一讲解点设置了 30 秒冷却时间。蓝牙触发需要现场信标和能接收信标事件的设备环境。

<a name="setup"></a>

## 接入自己的建筑

从[智石开放平台](https://open.brtmap.com)的「建筑与地图 → 建筑管理」核对建筑 ID 和地图访问令牌。

[地图 API](https://help.brtmap.com/docs/js/brtmap/BRTMAP.html) · [室内定位](https://help.brtmap.com/docs/js/brtloc/BRTLOC.html) · [SDK 交互示例](https://help.brtmap.com/online-example-threejs/index.html) · [智石科技官网](https://brtbeacon.cn/)

还没有项目配置？可以先在线体验，或[申请试用配置](#联系方式)。

## 本地运行

使用 Node.js 22 和 npm。

```sh
npm ci
npm run dev
```

在工程目录执行 `npm run build` 生成 `dist/`，运行 `npm run preview` 预览构建结果。

## 源码入口

| 源码入口 | 阅读重点 |
| --- | --- |
| [src/api/modules/guide.js](src/api/modules/guide.js) | 读取讲解点、缓存列表并上报播放事件。 |
| [src/brtmap/map/follow-guide.js](src/brtmap/map/follow-guide.js) | 跟踪楼层匹配、距离比较、信标匹配和延迟切换。 |
| [src/views/map/components/FollowGuide.vue](src/views/map/components/FollowGuide.vue) | 查看地图上的随行讲解控件。 |
| [src/modules/guide-audio.js](src/modules/guide-audio.js) | 查看音频地址解析、播放器连接和播放状态更新。 |

## 联系方式

如需室内地图制作、跨楼层路网配置或现场定位接入，请邮件联系 [cloud@brtbeacon.com](mailto:cloud@brtbeacon.com)，或用微信扫描下方二维码添加好友。添加时请备注 **BRTMap + 项目类型**，例如「BRTMap 展馆导览」。

<img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/assets/indoor-audio-guide/docs/readme/wechat.png" alt="微信添加好友二维码" width="240" />

## 使用与授权

本仓库的原创示例应用源码采用 [Apache License 2.0](LICENSE)。遵守协议即可使用、修改和分发这些代码，包括用于商业项目。再分发时，请按协议第 4 条附上协议副本、标明修改过的文件，并保留适用的声明。署名信息见 [NOTICE](NOTICE)。

开源授权仅涵盖上述源码。使用其他资源时，请分别确认授权范围。

- BRTMap 地图、定位和导航 SDK，以及建筑地图、兴趣点（POI）数据和在线服务，适用各自的授权条款。部署时请使用自己获授权的 API 密钥和访问令牌。
- BRTMap 和其他品牌的名称、商标及标识归各自权利人所有。使用品牌标识须遵守相应的商标规则。
- 图片、视频、字体等素材及第三方依赖适用各自的许可条款。
