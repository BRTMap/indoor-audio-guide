export default {
  miniProgram: {
    invalidPage: '跳转地址必须是当前小程序内的页面路径',
    sdkUnavailable: '微信小程序 SDK 未正确加载，请重试',
    environmentTimeout: '微信桥接未就绪，请在小程序内重新打开页面',
    environmentFailed: '小程序环境检查失败：{detail}',
    notInMiniProgram: '当前页面不在微信小程序 web-view 中',
    navigateTimeout: '小程序跳转未收到响应，请检查控制台日志',
    navigateFailed: '小程序跳转失败：{detail}',
  },
  poiCard: {
    close: "关闭",
    collect: "收藏",
    uncollect: "取消收藏",
    go: "立即前往",
    play: "播放讲解",
    playing: "讲解中",
  },
  poiShare: {
    share: '分享',
    failed: '分享失败，请重试',
  },
  followGuide: {
    empty: "当前建筑暂无语音讲解点",
    label: "跟随播",
    title: "跟随播功能说明",
    description: "开启后，跟随播会使用漫游定位和蓝牙扫描。靠近有语音讲解的景点时，将自动播放该景点的讲解。",
    confirm: "好的，我已知晓",
    loading: "正在加载语音导览点…",
    loadError: "语音导览点加载失败，请关闭后重试",
    playManually: "请点击播放器开始播放",
    audioError: "语音加载失败",
  },
  startup: {
    locateNavigateError: '定位导航配置加载失败，请检查网络或联系管理员',
    locateNavigateInvalid: '定位导航配置参数类型有误：{field}',
    signInvalid: "sign有误，请核实项目签名或联系管理员",
    loadError: "项目加载失败，请检查网络或联系管理员",
  },
	map: {
		poiDetailLoadError: "点位信息加载失败，请重试",
		loading: "加载中…",
		searchPlaceholder: "查找观鸟屋、实验区或缓冲区",
		collection: "我的收藏",
		history: "历史记录",
		clearHistory: "清除历史记录",
		setEnd: "设为终点",
		recommendError: "推荐项加载失败，请重试",

		search: "搜索",
		searchFailed: "搜索失败，请重试",
		title: "Map",
	}
}
