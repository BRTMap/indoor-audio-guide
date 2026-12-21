[![智石科技 · 西安奥体中心室内外导航](docs/readme/cover.webp)](https://brtbeacon.cn/)

# BRT · 室内语音导览与随行讲解

简体中文 · [English](README.en.md)　/　返回主仓库 · [室内地图与导航](https://github.com/Nanyou9/indoor-map/blob/main/README.md)　·　[智石科技官网](https://brtbeacon.cn/)

[重庆智石网络科技有限公司](https://brtbeacon.cn/next/about)专注于数字空间技术，将室内地图与物联网定位结合起来。商场、医院和展馆可以在同一张地图上为访客提供找店、导诊和路线指引，也可以用它管理场内人员和资产。

[智石智慧景区方案](https://brtbeacon.cn/next/solution/scenic)通过地图为游客提供定位与游览指引。这个示例把讲解点标在地图上，结合所在楼层、与展品的距离或蓝牙信标事件选择讲解内容，让游客边走边听。

## 线上体验

<p align="center">
  <a href="https://brtmap.com/workspace/users/jianhaoyu-ai/indoor-audio-guide/index.html"><strong>文旅语音导览</strong><br><img src="docs/readme/qr/indoor-audio-guide.png" width="212" alt="文旅语音导览体验二维码"></a>
</p>

## 源码入口

| 源码入口 | 阅读重点 |
| --- | --- |
| [src/api/modules/guide.js](src/api/modules/guide.js) | 读取讲解点、缓存列表并上报播放事件。 |
| [src/brtmap/map/follow-guide.js](src/brtmap/map/follow-guide.js) | 跟踪楼层匹配、距离比较、信标匹配和延迟切换。 |
| [src/views/map/components/FollowGuide.vue](src/views/map/components/FollowGuide.vue) | 查看地图上的随行讲解控件。 |
| [src/modules/guide-audio.js](src/modules/guide-audio.js) | 查看音频地址解析、播放器连接和播放状态更新。 |

## 本地运行

使用 Node.js 22 和 npm。

```sh
npm ci
npm run dev
```

在工程目录执行 `npm run build` 生成 `dist/`，运行 `npm run preview` 预览构建结果。

## 相关应用示例

| 选择示例 | 适合解决的问题 |
| --- | --- |
| [会展地图与展位查找](https://github.com/Nanyou9/exhibition-indoor-map/blob/main/README.md) | 对比手机端展位搜索与导引屏展厅目录 |
| [医院科室导航](https://github.com/Nanyou9/hospital-indoor-navigation/blob/main/README.md) | 从科室目录筛选楼层并定位到诊区 |

## 合作品牌

<table>
  <tr>
    <td align="center" valign="middle" width="25%"><a href="https://brtbeacon.cn/next/about#partners"><img src="docs/readme/partners/onepark.png" width="132" alt="湾悦城"></a></td>
    <td align="center" valign="middle" width="25%"><a href="https://brtbeacon.cn/next/about#partners"><img src="docs/readme/partners/shanghai-metro.png" width="102" alt="上海地铁"></a></td>
    <td align="center" valign="middle" width="25%"><a href="https://brtbeacon.cn/next/about#partners"><img src="docs/readme/partners/shenzhen-metro.png" width="132" alt="深圳地铁"></a></td>
    <td align="center" valign="middle" width="25%"><a href="https://brtbeacon.cn/next/about#partners"><img src="docs/readme/partners/nanning-airport.png" width="132" alt="南宁吴圩国际机场"></a></td>
  </tr>
  <tr>
    <td align="center" valign="middle" width="25%"><a href="https://brtbeacon.cn/next/about#partners"><img src="docs/readme/partners/xian-olympic.png" width="132" alt="西安奥体中心"></a></td>
    <td align="center" valign="middle" width="25%"><a href="https://brtbeacon.cn/next/about#partners"><img src="docs/readme/partners/shenzhen-world.png" width="132" alt="深圳国际会展中心"></a></td>
    <td align="center" valign="middle" width="25%"><a href="https://brtbeacon.cn/next/about#partners"><img src="docs/readme/partners/jinan-hospital.png" width="132" alt="济南市中心医院"></a></td>
    <td align="center" valign="middle" width="25%"><a href="https://brtbeacon.cn/next/about#partners"><img src="docs/readme/partners/tongji.png" width="105" alt="同济大学"></a></td>
  </tr>
  <tr>
    <td align="center" valign="middle" width="25%"><a href="https://brtbeacon.cn/next/about#partners"><img src="docs/readme/partners/baidu.png" width="98" alt="百度"></a></td>
    <td align="center" valign="middle" width="25%"><a href="https://brtbeacon.cn/next/about#partners"><img src="docs/readme/partners/china-telecom.png" width="114" alt="中国电信"></a></td>
    <td align="center" valign="middle" width="25%"><a href="https://brtbeacon.cn/next/about#partners"><img src="docs/readme/partners/alibaba.png" width="114" alt="阿里巴巴"></a></td>
    <td align="center" valign="middle" width="25%"><a href="https://brtbeacon.cn/next/about#partners"><img src="docs/readme/partners/wechat.png" width="114" alt="微信"></a></td>
  </tr>
</table>

[查看智石官网的全部合作品牌](https://brtbeacon.cn/next/about#partners)

## 使用与授权

本示例依赖 BRT 服务。复用或分发前，请确认源码、SDK、地图和图片的授权范围。各品牌标识归其权利人所有。
