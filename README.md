# BRT · 室内语音导览：讲解点、位置触发与音频播放

简体中文 · [English](README.en.md)　/　返回主仓库 · [室内地图与导航](https://github.com/Nanyou9/indoor-map/blob/main/README.md)

**线上体验**　[文旅语音导览](https://brtmap.com/workspace/users/jianhaoyu-ai/indoor-audio-guide/index.html)

这个 BRT Vue 3 示例适合研究博物馆和展馆的随行讲解。应用在地图上标记讲解点，结合楼层、位置或蓝牙信标事件选择候选讲解内容，并同步播放状态。

## 操作流程与源码入口

先确认讲解点和音频资源都可用，再分别测试坐标和信标事件。这样可以区分内容加载问题和现场触发问题。

| 源码入口 | 阅读重点 |
| --- | --- |
| [src/api/modules/guide.js](src/api/modules/guide.js) | 读取讲解点、缓存列表并上报播放事件。 |
| [src/brtmap/map/follow-guide.js](src/brtmap/map/follow-guide.js) | 跟踪楼层匹配、距离比较、信标匹配和延迟切换。 |
| [src/views/map/components/FollowGuide.vue](src/views/map/components/FollowGuide.vue) | 查看地图上的随行讲解控件。 |
| [src/modules/guide-audio.js](src/modules/guide-audio.js) | 查看音频地址解析、播放器连接和播放状态更新。 |

## 本地运行

### 数据与发布边界

本仓库仅分发前端源码。首次运行前，请将获准使用的三份 JSON 放入**各工程**的 `public/local-data/`。每个工程独立配置。缺少数据时仍能构建，但无法展示实际地图。

| 文件 | 内容 |
| --- | --- |
| `project.json` | 包含 `code: 0`、`result.building`、`result.applications`、`result.functions` 的项目信息，顶层 `productApiOrigin` 填写获准使用的 HTTPS 服务源地址（不带路径或末尾斜杠） |
| `responses.json` | 按路径保存的非产品接口响应，如分类、搜索词与地图附加资源 |
| `places.json` | `all` 地点数组和按业务分类的地点列表 |

站点图片和定制配置可通过 `src/site.local.js` 默认导出。切勿在前端写入服务端密钥。开发与预览默认限本机。**浏览器可以读取本机演示数据，构建产物也会包含这些数据和定制素材。请勿直接分发本地目录或 dist。** 如需公开演示，应另备已授权的示例数据和受限的浏览器凭据。

建议使用 Node.js 22 和 npm。项目基于 Vue 3、Vite、Pinia 和 Vue Router，直接读取本地项目快照，无需配置项目签名。

在本机使用授权签名获取项目信息后，从响应中移除签名及账号字段，只在本地修改 `result.name` 和 `result.nameEn`。浏览器启动时直接读取 `project.json`，不发送项目签名。

> 产品信息、系统配置和其他带产品 ID 的业务请求直接访问线上服务，失败时不使用旧快照。主产品 ID 取自 `applications`，寻车等功能 ID 取自 `functions`。POI 搜索、分类等继续读取本地文件。地图 SDK 和底图仍需联网。仅使用获准的测试数据，勿公开本地授权信息。

[`src/config.js`](src/config.js) · [`public/config.js`](public/config.js)

```sh
npm ci
npm run dev
```

打开 Vite 在终端打印的地址。在含有 `package.json` 的同一目录执行 `npm run build` 生成 `dist/`，再用 `npm run preview` 预览。

## 如何验证

选两个有不同音频的讲解点，在支持定位的设备上从一点走向另一点。核对高亮、声音和切换时机，再到同坐标附近的另一楼层复测。

## 常见问题

### 靠近讲解点为什么没有立即播放？

当前实现的默认半径值为 `6`，可由讲解点的 `radius` 覆盖。切换延迟常量为 `5000` 毫秒。排查时还要检查楼层、播放阻止条件、音频地址和浏览器播放权限。

### 部署网页就能收到蓝牙信标吗？

需要设备和运行环境提供信标事件。源码按 `major_minor` 匹配，并要求 `rssi > -72`。这是当前代码的筛选条件，现场效果需实测。

## 相关应用示例

| 选择示例 | 适合解决的问题 |
| --- | --- |
| [会展地图与展位查找](https://github.com/Nanyou9/exhibition-indoor-map/blob/main/README.md) | 对比手机端展位搜索与导引屏展厅目录 |
| [医院科室导航](https://github.com/Nanyou9/hospital-indoor-navigation/blob/main/README.md) | 从科室目录筛选楼层并定位到诊区 |

## 使用与授权

本仓库提供前端示例，运行依赖 BRT 服务。复用或分发前，请分别确认源码、SDK、地图和业务素材的授权范围。公开配置与截图前请移除客户标识和未经授权的签名。
