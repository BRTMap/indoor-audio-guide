<template>
  <div class="map-follow-guide" :class="{ hidden: bottomStore.hideControls, dragging: bottomStore.dragging }" :style="controlStyle">
    <button
      type="button"
      role="switch"
      class="follow-switch"
      :aria-checked="enabled"
      @click="toggle"
    >
      <i class="brt-icon" :class="enabled ? 'brt-switch-on' : 'brt-switch-off'" aria-hidden="true"></i>
      <span>{{ t("followGuide.label") }}</span>
    </button>

    <PageError v-if="enabled && (audioMessage || status === 'followGuide.loadError')">{{ t(audioMessage || status) }}</PageError>
    <p v-else-if="enabled && status" class="follow-status" role="status">{{ t(audioMessage || status) }}</p>

    <dialog ref="explanation" class="follow-explanation" aria-labelledby="follow-guide-title" @close="explaining = false">
      <h2 id="follow-guide-title">{{ t("followGuide.title") }}</h2>
      <p>{{ t("followGuide.description") }}</p>
      <form method="dialog">
        <button type="submit">{{ t("followGuide.confirm") }}</button>
      </form>
    </dialog>
  </div>
</template>

<script setup>
import PageError from "@/components/page-error/Index.vue";
import { computed, onActivated, onDeactivated, onMounted, onUnmounted, ref, shallowRef, watch } from "vue";
import { getFollowGuidePoints } from "@/api";
import { mapReady } from "@/brtmap/map";
import { $locatePoint, locationReady } from "@/brtmap/location";
import { bindFollowGuide } from "@/brtmap/map/follow-guide";
import components from "@/components";
import Config from "@/config";
import { clearGuidePlayback, guidePlayback, playGuideTrack, prepareGuidePlayer, resolveGuideAudioURL } from "@/modules/guide-audio";
import i18n from "@/i18n";
import { useAppStore } from "@/pinia";
import { bottomStore } from "@/stores/bottomStore";

const props = defineProps({ suspended: Boolean });
const appStore = useAppStore();
const t = i18n.global.t;
const controlStyle = computed(() => ({ "--follow-guide-offset": `${24 + bottomStore.bottom}px` }));
const enabled = ref(false);
const active = ref(false);
const explanation = ref(null);
const explaining = ref(false);
const map = shallowRef(null);
const location = shallowRef(null);
const points = shallowRef(null);
const selected = shallowRef(null);
const playing = shallowRef(null);
const status = ref("");
const audioMessage = ref("");
let explanationShown = false;
let mounted = true;
let guideRequest = 0;
let binding;
let ownsIntro = false;
let showedIntro = false;
const lastPlayed = new Map();

function toGuidePoint(item) {
  if (!item?.poi || ![true, 1, "true", "1"].includes(item.audioSwitch) ||
    typeof item.audioResource !== "string" || !item.audioResource.trim()) return null;

  const { poi } = item;
  const x = Number(poi.LABEL_X ?? NaN);
  const y = Number(poi.LABEL_Y ?? NaN);
  if (!Number.isFinite(x) || !Number.isFinite(y)) return null;

  const src = resolveGuideAudioURL(item.audioResource);
  if (!src) return null;

  return {
    id: item.id,
    poi,
    x,
    y,
    src,
    radius: Math.max(0, Number(item.audioTargetRadius) || 0),
    beacon: item.beaconTargetMajor != null && item.beaconTargetMajor !== "" &&
      item.beaconTargetMinor != null && item.beaconTargetMinor !== ""
      ? `${item.beaconTargetMajor}_${item.beaconTargetMinor}` : null,
  };
}

async function toggle() {
  enabled.value = !enabled.value;
  const request = ++guideRequest;
  status.value = "";
  if (!enabled.value) {
    clearAudio(true);
    return;
  }

  if (!explanationShown && explanation.value?.showModal) {
    explanationShown = true;
    explaining.value = true;
    explanation.value.showModal();
  }

  prepareGuidePlayer().catch(() => {});
  if (points.value?.length) return;
  status.value = "followGuide.loading";
  try {
    const list = await getFollowGuidePoints(appStore.productId, appStore.project.building.id);
    if (request !== guideRequest) return;
    points.value = list.map(toGuidePoint).filter(Boolean);
    status.value = points.value.length ? "" : "followGuide.empty";
  } catch {
    if (request === guideRequest) status.value = "followGuide.loadError";
  }
}

function finishTrack() {
  if (selected.value) {
    lastPlayed.set(selected.value, Date.now());
    selected.value = null;
  }
  playing.value = null;
  binding?.highlight(null);
}

function hideFollowIntro() {
  if (!ownsIntro) return;
  ownsIntro = false;
  components.hide("map-poi-intro");
}

function clearAudio(hideIntro = false) {
  clearGuidePlayback("follow");
  finishTrack();
  audioMessage.value = "";
  if (hideIntro) hideFollowIntro();
}

function onSelect(point) {
  finishTrack();
  selected.value = point;
  showedIntro = false;
  audioMessage.value = "";
  playGuideTrack({
    id: point.id,
    src: point.src,
    cover: point.poi.LOGO || point.poi.ICON || point.poi.images?.[0],
    productId: appStore.productId,
    source: "follow",
  });
}

function getPlaybackBlockReason(point) {
  if (!enabled.value || !active.value || props.suspended) return "跟随播未启用或已暂停";
  if (point && point.src === selected.value?.src) return "该音频已被选中";
  if (point && Date.now() - (lastPlayed.get(point) ?? -Infinity) < 30000) return "该讲解点处于 30 秒冷却期";
  return "";
}

function getActiveAudioSource() {
  const track = guidePlayback.value;
  if (track?.status === "loading" || track?.status === "playing") return track.src;
  return null;
}

watch(guidePlayback, (track) => {
  const point = selected.value;
  if (!point) return;
  if (!track || track.source !== "follow" || track.src !== point.src) {
    finishTrack();
    audioMessage.value = "";
    hideFollowIntro();
    return;
  }

  if (Config.debug) globalThis.console.info("[跟随播] 音频状态", { 讲解点ID: point.id, 状态: track.status });
  const isPlaying = track.status === "playing";
  playing.value = isPlaying ? point : null;
  binding?.highlight(playing.value);
  if (track.status === "error" || track.status === "ended") {
    finishTrack();
    audioMessage.value = track.status === "error" ? "followGuide.audioError" : "";
    return;
  }

  audioMessage.value = track.status === "blocked" ? "followGuide.playManually" : "";
  if (!isPlaying || showedIntro) return;
  showedIntro = true;
  if (components.hasVisible("map-poi-detail")) return;
  binding?.showOnMap(point);
  ownsIntro = true;
  components.show("map-poi-intro", { ...point.poi, followGuide: true });
});

const onIntro = ({ detail }) => { ownsIntro = Boolean(detail?.followGuide); };
const onIntroHidden = () => { ownsIntro = false; };

watch(
  [enabled, active, () => props.suspended, explaining, map, location, points],
  ([isEnabled, isActive, suspended, isExplaining, mapInstance, locationInstance, guidePoints], _, onCleanup) => {
    if (!isEnabled || !isActive || suspended || isExplaining || !mapInstance || !locationInstance || !guidePoints?.length) return;
    binding = bindFollowGuide({
      map: mapInstance,
      location: locationInstance,
      points: guidePoints,
      getPlaybackBlockReason,
      onSelect,
      getPlayingPoint: () => playing.value,
      getActiveAudioSource,
      debug: Config.debug,
    });
    binding.onLocation($locatePoint);
    onCleanup(() => {
      binding.dispose();
      binding = null;
      clearAudio(true);
    });
  },
);

onMounted(() => {
  window.addEventListener("map-poi-intro.show", onIntro);
  window.addEventListener("map-poi-intro.hide", onIntroHidden);
  mapReady((instance) => { if (mounted) map.value = instance; });
  locationReady((instance) => { if (mounted) location.value = instance; });
});
onActivated(() => { active.value = true; });
onDeactivated(() => {
  active.value = false;
  explanation.value?.close();
});
onUnmounted(() => {
  mounted = false;
  guideRequest += 1;
  window.removeEventListener("map-poi-intro.show", onIntro);
  window.removeEventListener("map-poi-intro.hide", onIntroHidden);
});
</script>

<style scoped lang="less">
.map-follow-guide {
  position: absolute;
  right: 12px;
  bottom: calc(var(--follow-guide-offset) + 53px);
  z-index: 1001;
  transition: bottom 0.2s linear, transform 0.18s ease;
}

.map-follow-guide.dragging {
  transition: transform 0.18s ease;
}

.map-follow-guide.hidden {
  pointer-events: none;
  transform: translateX(calc(100% + 12px));
}

.follow-switch {
  width: 45px;
  height: 45px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2px;
  padding: 0;
  border: 0;
  border-radius: var(--map-control-radius);
  background: var(--map-control-bg);
  box-shadow: var(--map-control-shadow);
  color: #333;
  font-size: 11px;
  line-height: 1.25;
}

.follow-switch .brt-icon {
  color: #aaa;
  font-size: 17px;
}

.follow-switch[aria-checked="true"] .brt-icon {
  color: var(--brt-primary);
}

.follow-status {
  position: absolute;
  right: calc(100% + 8px);
  bottom: 0;
  background: var(--map-control-bg);
  box-shadow: var(--map-control-shadow);
  border-radius: var(--map-control-radius);
  margin: 0;
  padding: 8px 10px;
  color: #333;
  font-size: 12px;
}

.follow-status {
  width: max-content;
  max-width: calc(100vw - 85px);
}

.follow-explanation {
  position: fixed;
  inset: 0;
  height: fit-content;
  margin: auto;
  width: min(290px, calc(100vw - 32px));
  padding: 20px;
  border: 0;
  border-radius: var(--map-control-radius);
  color: #333;
  box-sizing: border-box;
}

.follow-explanation::backdrop {
  background: rgba(0, 0, 0, 0.38);
}

.follow-explanation h2 {
  margin: 0 0 12px;
  font-size: 16px;
  text-align: center;
}

.follow-explanation p {
  margin: 0;
  font-size: 13px;
  line-height: 1.6;
}

.follow-explanation form {
  margin-top: 14px;
  text-align: center;
}

.follow-explanation button {
  padding: 6px 12px;
  border: 0;
  background: transparent;
  color: var(--brt-primary);
  font-size: 14px;
}
</style>

<style lang="less">
.map-follow-guide-marker {
  width: 1px;
  height: 1px;
  pointer-events: none;

  > i {
    position: absolute;
    left: 50%;
    bottom: -10px;
    display: block;
    width: 50px;
    height: 60px;
    transform: translateX(-50%);
    background: url("@/assets/map/audio-guide.png") center / auto 100% no-repeat;
  }

  &.playing > i {
    transform: translateX(-50%) scale(1.25);
    transform-origin: center bottom;
    background-image: url("@/assets/map/audio-guide-play.png");
  }
}
</style>
