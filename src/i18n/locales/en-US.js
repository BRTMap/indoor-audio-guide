export default {
  miniProgram: {
    invalidPage: 'The destination must be a page path in the current mini program.',
    sdkUnavailable: 'The WeChat mini program SDK is unavailable. Please try again.',
    environmentTimeout: 'The WeChat bridge is not ready. Reopen this page in the mini program.',
    environmentFailed: 'Mini program environment check failed: {detail}',
    notInMiniProgram: 'This page is not running in a WeChat mini program web-view.',
    navigateTimeout: 'No response from mini program navigation. Check the console logs.',
    navigateFailed: 'Mini program navigation failed: {detail}',
  },
  poiCard: {
    close: "Close",
    collect: "Collect",
    uncollect: "Remove from collection",
    go: "Go here",
    play: "Play audio",
    playing: "Playing",
  },
  poiShare: {
    share: 'Share',
    failed: 'Sharing failed. Please try again.',
  },
  followGuide: {
    empty: "No audio guides are available for this building.",
    label: "Follow",
    title: "About Follow",
    description: "Follow uses roaming location and Bluetooth scanning to play audio automatically when you approach an attraction with an audio guide.",
    confirm: "Got it",
    loading: "Loading audio guide points…",
    loadError: "Could not load audio guide points. Turn Follow off and on to retry.",
    playManually: "Tap play to start the audio",
    audioError: "Could not load the audio",
  },
  startup: {
    locateNavigateError: 'Failed to load location/navigation settings. Check your connection or contact the administrator.',
    locateNavigateInvalid: 'Invalid location/navigation setting type: {field}',
    signInvalid: "Invalid sign. Please verify the project sign or contact your administrator.",
    loadError: "Unable to load the project. Check your connection or contact your administrator.",
  },
	map: {
		poiDetailLoadError: "Could not load point information. Please try again.",
		loading: "Loading…",
		searchPlaceholder: "Find bird hides, research or buffer zones",
		collection: "My Collection",
		history: "History",
		clearHistory: "Clear history",
		setEnd: "Set as destination",
		recommendError: "Unable to load recommendations",

		search: "Search",
		searchFailed: "Search failed. Please try again.",
		title: "Map",
	}
}
