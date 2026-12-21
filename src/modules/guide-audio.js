import { shallowRef, watch } from "vue";
import Config from "@/config";
import { reportGuideAudioPlayed } from "@/api/modules/guide";
import { bottomStore } from "@/stores/bottomStore";

export const guidePlayback = shallowRef(null);

let player;
let loading;
let media;
let requestId = 0;
let reported = false;

export function resolveGuideAudioURL(resource) {
  if (typeof resource !== "string" || !resource.trim()) return "";
  try {
    const url = new URL(resource, new URL(Config.filesURL, window.location.href));
    if (!["http:", "https:"].includes(url.protocol)) return "";
    if (url.hostname === "p.brtbeacon.net") url.hostname = "p1.brtbeacon.net";
    return url.href;
  } catch {
    return "";
  }
}

function setStatus(status) {
  if (guidePlayback.value?.status !== status && guidePlayback.value) {
    guidePlayback.value = { ...guidePlayback.value, status };
  }
}

function onPlaying() {
  const track = guidePlayback.value;
  if (!track) return;
  setStatus("playing");
  if (reported || track.id == null || !track.productId) return;
  reported = true;
  reportGuideAudioPlayed(track.productId, track.id).catch(() => {});
}

function syncPosition() {
  // The SDK sets top when the user has dragged the floating player.
  const container = player?.container;
  if (!container || container.style.top) return;
  const bottom = Math.min(window.innerHeight - 54, Math.max(135, bottomStore.bottom + 12));
  container.style.bottom = Math.max(0, bottom) + "px";
}
watch(() => bottomStore.bottom, syncPosition);

function connectPlayer(AudioPlayer) {
  player = new AudioPlayer();
  media = player.$audio?.__voice__;
  player.on("pause", () => setStatus("paused"));
  player.on("ended", () => setStatus(media?.error ? "error" : "ended"));
  player.on("close", () => {
    requestId += 1;
    guidePlayback.value = null;
  });

  if (media) {
    media.addEventListener("playing", onPlaying);
    const nativePlay = media.play.bind(media);
    // The SDK uses play() internally without handling its returned promise.
    media.play = () => {
      const request = requestId;
      return nativePlay()?.catch((error) => {
        if (request !== requestId || !guidePlayback.value || error.name === "AbortError") return;
        player.pause(false);
        setStatus(error.name === "NotAllowedError" ? "blocked" : "error");
      });
    };
  } else {
    player.on("play", onPlaying);
  }
  syncPosition();
  return player;
}

export function prepareGuidePlayer() {
  if (player) return Promise.resolve(player);
  if (loading) return loading;

  loading = new Promise((resolve, reject) => {
    if (window.brtsaas?.AudioPlayer) {
      resolve(window.brtsaas.AudioPlayer);
      return;
    }
    const script = document.createElement("script");
    script.src = "https://brtmap.com/js-sdk/plugin/brtsaas.audioplayer.min.js";
    const fail = () => {
      script.remove();
      reject(new Error("BRT audio player SDK load failed"));
    };
    script.onload = () => window.brtsaas?.AudioPlayer ? resolve(window.brtsaas.AudioPlayer) : fail();
    script.onerror = fail;
    document.head.appendChild(script);
  }).then(connectPlayer).finally(() => { loading = null; });

  return loading;
}

export async function playGuideTrack(track, { toggle = false } = {}) {
  const current = guidePlayback.value;
  const sameTrack = current?.src === track.src;
  if (sameTrack && current.status === "loading") return;
  if (sameTrack && current.status === "playing") {
    if (toggle) player.pause();
    return;
  }

  const request = ++requestId;
  if (!sameTrack) {
    player?.clear();
    reported = false;
  }
  guidePlayback.value = { ...track, status: "loading" };

  try {
    const instance = await prepareGuidePlayer();
    if (request !== requestId) return;
    if (instance.audioParams?.src !== track.src || current?.status === "error") {
      instance.setAudio({ id: track.id, src: track.src, cover: track.cover });
    }
    instance.show().play();
  } catch {
    if (request === requestId) setStatus("error");
  }
}

export function clearGuidePlayback(source) {
  const track = guidePlayback.value;
  if (!track || (source && track.source !== source)) return;
  requestId += 1;
  guidePlayback.value = null;
  player?.clear();
}
