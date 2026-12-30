<template>
  <div
    ref="domRef"
    class="brtcc-map-poi-detail"
    :class="{ visible }"
  >

    <section v-if="poi" class="poi-summary">
      <button type="button" class="summary-close" :aria-label="t('poiCard.close')" @click="close">
        <i class="brt-icon brt-close" aria-hidden="true"></i>
      </button>

      <div class="summary-content">
        <div class="summary-image">
          <img v-if="coverSources[coverIndex]" :src="coverSources[coverIndex]" alt="" @error="coverIndex++" />
          <i v-else class="brt-icon brt-marker-fill" aria-hidden="true"></i>
        </div>
        <div class="summary-copy">
          <h2>{{ poiName }}</h2>
          <div class="summary-meta">
            <div class="summary-tags">
              <span v-if="categoryName" class="summary-category">{{ categoryName }}</span>
              <span v-for="tag in poiTags" :key="tag" class="summary-tag">{{ tag }}</span>
              <span v-if="distanceText" class="summary-distance">
                <i class="brt-icon brt-marker-fill" aria-hidden="true"></i>{{ distanceText }}
              </span>
            </div>
            <div v-if="guide" class="summary-tools">
              <button type="button" class="summary-collect" :aria-label="collectionLabel" :aria-pressed="isCollected" @click="toggleCollection">
                <i class="brt-icon" :class="collectionIcon" aria-hidden="true"></i>
              </button>
              <button type="button" class="summary-share" :aria-label="t('poiShare.share')" :disabled="sharing" @click="onShare">
                <i class="brt-icon brt-share-a" aria-hidden="true"></i>
              </button>
            </div>
          </div>
          <p v-if="summaryText" class="summary-description">{{ summaryText }}</p>
        </div>
      </div>

      <div class="summary-actions">
        <template v-if="!guide">
          <button type="button" class="summary-secondary" :disabled="sharing" @click="onShare">
            <i class="brt-icon brt-share-a" aria-hidden="true"></i>{{ t("poiShare.share") }}
          </button>
          <button type="button" class="summary-secondary" :class="{ collected: isCollected }" :aria-label="collectionLabel" :aria-pressed="isCollected" @click="toggleCollection">
            <i class="brt-icon" :class="collectionIcon" aria-hidden="true"></i>{{ t("poiCard.collect") }}
          </button>
        </template>
        <button type="button" class="summary-primary" :class="{ outlined: guide }" @click="goHere">
          <i class="brt-icon brt-nav-b" aria-hidden="true"></i>{{ t("poiCard.go") }}
        </button>
        <button v-if="guide" type="button" class="summary-primary" :aria-pressed="audioPlaying" @click="toggleAudio">
          <i class="brt-icon" :class="audioPlaying ? 'brt-pause' : 'brt-play'" aria-hidden="true"></i>
          {{ t(audioPlaying ? "poiCard.playing" : "poiCard.play") }}
        </button>
      </div>
    </section>

    <PageError v-if="visible && message">{{ message }}</PageError>
  </div>
</template>

<script setup>
import PageError from "@/components/page-error/Index.vue";
import { focusPoiOnMap } from "@/brtmap/map/route";
import { computed, nextTick, onMounted, onUnmounted, ref, shallowRef, watch } from "vue";
import { Math as BrtMath } from "brt-utils";
import i18n from "@/i18n";
import { $dom, $map } from "@/brtmap/map";
import { $locatePoint } from "@/brtmap/location";
import { bottomStore } from "@/stores/bottomStore";
import pinia, { useAppStore, useCollectionStore } from "@/pinia";
import { Share } from '@/modules/share';
import Config from "@/config";
import { getFollowGuidePoints } from "@/api";
import { guidePlayback, playGuideTrack, prepareGuidePlayer, resolveGuideAudioURL } from "@/modules/guide-audio";

const collectionStore = useCollectionStore();
const emit = defineEmits(["share"]);

const visible = ref(false);
const poi = ref(null);
const domRef = ref(null);
const message = ref("");
const guide = shallowRef(null);
const audioPlaying = computed(() => {
  const track = guidePlayback.value;
  return track?.status === "playing" && track.src === guide.value?.src;
});
const coverIndex = ref(0);
const appStore = useAppStore(pinia);

let guideRequest = 0;
let resizeObserver;

let marker = null;
let messageTimer = null;

const locale = computed(() => i18n.global.locale);
const t = (text) => i18n.global.t(text);
const poiName = computed(() =>
  locale.value === "en"
    ? poi.value?.NAME_EN || poi.value?.EN || poi.value?.NAME
    : poi.value?.NAME,
);
const categoryName = computed(() =>
  locale.value === "en" ? poi.value?.CATEGORY_EN : poi.value?.CATEGORY_NAME,
);
const poiTags = computed(() => {
  const tags = poi.value?.TAGS_V1 || poi.value?.TAGS;
  if (!Array.isArray(tags)) return [];
  return [...new Set(tags.map((tag) => typeof tag === "string" ? tag
    : locale.value === "en" ? tag?.NAME_EN || tag?.NAME : tag?.NAME).filter(Boolean))];
});
const isCollected = computed(() => collectionStore.has(poi.value));
const collectionLabel = computed(() => t(isCollected.value ? "poiCard.uncollect" : "poiCard.collect"));
const collectionIcon = computed(() => isCollected.value ? "brt-favorites-fill" : "brt-favorites-line");
const coverSources = computed(() => {
  const item = poi.value;
  if (!item) return [];
  const categoryIcon = item.CATEGORY_ID
    ? Config.filesURL + "/BRTMap/images/" + encodeURIComponent(item.CATEGORY_ID) + "_normal.png"
    : "";
  return [...new Set([item.LOGO, ...(Array.isArray(item.images) ? item.images : []), item.ICON, categoryIcon]
    .filter((url) => typeof url === "string" && url.trim()))];
});
const introContent = computed(() => {
  const intro = poi.value?.introduction;
  const text =
    locale.value === "en" ? intro?.introductionEn : intro?.introduction;
  return (typeof intro === "string" ? intro : text) || "";
});
const summaryText = computed(() => {
  if (!introContent.value) return "";
  const document = new DOMParser().parseFromString(introContent.value, "text/html");
  return (document.body.textContent || "").replace(/\s+/g, " ").trim();
});
const distanceText = computed(() =>
  Number.isFinite(poi.value?.DISTANCE) ? formatUnit(poi.value.DISTANCE) : "",
);
const formatUnit = (value) => {
  const num = Number(value);
  if (!Number.isFinite(num)) return value;
  return Math.trunc(num) + "m";
};

const getLngLat = (item) => {
  const lng = Number(item.LNG ?? item.lng);
  const lat = Number(item.LAT ?? item.lat);
  if (Number.isFinite(lng) && Number.isFinite(lat)) return { lng, lat };

  const x = Number(item.LABEL_X ?? item.x);
  const y = Number(item.LABEL_Y ?? item.y);
  if (!Number.isFinite(x) || !Number.isFinite(y)) return null;
  return $map?.mercatorToLngLat?.(x, y) || null;
};

const getDistance = (item) => {
  if (item.DISTANCE != null && item.DISTANCE !== "" && Number.isFinite(Number(item.DISTANCE))) return Number(item.DISTANCE);
  const locatePoint = $locatePoint;
  const lngLat = getLngLat(item);
  if (!locatePoint || !lngLat || !BrtMath?.LngLatDistance) return "";

  let distance = Math.floor(
    BrtMath.LngLatDistance(locatePoint, [lngLat.lng, lngLat.lat]),
  );
  const locateFloor = Number(
    locatePoint.floor === "all" ? 0 : locatePoint.floor,
  );
  const poiFloor = Number(item.FLOOR_NUMBER ?? item.floor ?? 0);
  if (Number.isFinite(locateFloor) && Number.isFinite(poiFloor)) {
    const diff = locateFloor * poiFloor < 0 ? 1 : 0;
    distance += (Math.abs(locateFloor - poiFloor) - diff) * 20;
  }
  return distance;
};

const normalizePoi = (source) => {
  const next = JSON.parse(JSON.stringify(source || {}));
  const lngLat = getLngLat(next);
  if (lngLat) {
    next.LNG = lngLat.lng;
    next.LAT = lngLat.lat;
  }

  next.introduction =
    next.mode?.find?.((item) => item.name === "introduction")?.content ||
    next.introduction ||
    null;
  next.DISTANCE = getDistance(next);
  return next;
};

const createMarker = () => {
  if (marker || !window.brtmap?.Symbol?.DivMarker || !$map) return;
  marker = new window.brtmap.Symbol.DivMarker({
    content: "<i></i>",
    mainClassName: "map-poi-detail-marker-zindex",
    className: "map-poi-detail-marker",
    clickable: false,
    zIndex: 9,
  }).addTo($map);
};

const moveMapToPoi = (item) => {
  const lngLat = getLngLat(item);
  if (!$map || !lngLat) return;

  createMarker();
  marker?.show?.();
  marker?.setCoords?.(
    lngLat,
    item.FLOOR_NUMBER ?? item.FLOOR_ID ?? "all",
    item.BUILDING_ID ?? "all",
  );

  focusPoiOnMap(item, {
    minZoom: 19,
    isCurrent: () => visible.value && poi.value === item,
  }).catch((error) => console.warn("[map POI] Focus failed", error));
};

const showMessage = (content) => {
  window.clearTimeout(messageTimer);
  message.value = content;
  messageTimer = window.setTimeout(() => {
    message.value = "";
  }, 2000);
};

function syncSummaryHeight() {
  if (visible.value && domRef.value) {
    bottomStore.setBottom(domRef.value.clientHeight, "map-poi-detail");
  }
}

function toggleAudio() {
  if (!guide.value) return;
  playGuideTrack({
    ...guide.value,
    cover: coverSources.value[coverIndex.value],
    productId: appStore.productId,
    source: "poi",
  }, { toggle: true });
}

watch(guidePlayback, (track) => {
  if (!visible.value || !guide.value || track?.source !== "poi" || track.src !== guide.value.src) return;
  if (track.status === "error") showMessage(t("followGuide.audioError"));
  if (track.status === "blocked") showMessage(t("followGuide.playManually"));
});

async function loadPoiGuide(item, request) {
  const update = (point) => {
    const src = resolveGuideAudioURL(point?.audioResource);
    if (!src) return false;
    if (guideRequest === request) {
      guide.value = { id: point.id, src };
      prepareGuidePlayer().catch(() => {});
    }
    return true;
  };
  if (update(item.guidePoint) || !appStore.productId) return;
  const id = item.POI_ID ?? item.ID ?? item.poiId;
  if (!id) return;
  try {
    const list = await getFollowGuidePoints(appStore.productId, appStore.project.building.id);
    const point = list.find((item) => String(item?.poiId ?? item?.poi?.POI_ID ?? "") === String(id) &&
      resolveGuideAudioURL(item?.audioResource));
    if (point) update(point);
  } catch {
    // Keep the regular POI actions available if the guide service is unavailable.
  }
}

const show = async (source) => {
  if (!source) return;
  const request = ++guideRequest;
  guide.value = null;
  coverIndex.value = 0;
  poi.value = normalizePoi(source);
  visible.value = true;
  $map?.setVisibilityMode?.("always");
  moveMapToPoi(poi.value);
  loadPoiGuide(poi.value, request);
  await nextTick();
  syncSummaryHeight();
};

const hide = (options = {}) => {
  if (!visible.value) return;
  const shouldRestoreSearch = poi.value?.fromSearch;
  const searchSource = poi.value?.searchSource;
  visible.value = false;
  guideRequest += 1;
  bottomStore.reset("map-poi-detail");
  if (!options.preserveVisibilityMode) $map?.setVisibilityMode?.("auto");
  if ($dom) $dom.style.transform = "";
  marker?.clear?.();
  marker?.hide?.();
  if (shouldRestoreSearch && !options.suppressRestore)
    window.dispatchEvent(
      new CustomEvent("map-poi-detail.close-from-search", {
        detail: { source: searchSource },
      }),
    );
};

const close = () => {
  hide();
};

const toggleCollection = () => {
  if (!poi.value) return;
  const collected = collectionStore.toggle(poi.value);
  showMessage(
    collected
      ? t({ zh: "收藏成功", en: "Added to collection" })
      : t({ zh: "已取消收藏", en: "Removed from collection" }),
  );
};

const sharing = ref(false);
const onShare = async () => {
  const current = poi.value;
  if (!current || sharing.value) return;
  const project = appStore.project;
  const english = locale.value === "en";
  const name = english ? current.NAME_EN || current.EN : current.NAME;
  const buildingName = english
    ? current.BUILDING_EN || current.addressEn || project?.nameEn
    : current.BUILDING_NAME || current.address || project?.name;
  const sharePath = globalThis.location.href.split("#")[0].split("?")[0];
  sharing.value = true;
  try {
    await Share.toPage({
      buildingName,
      poiName: name,
      poiId: current.POI_ID,
      floorName: current.FLOOR_NAME,
      title: `${name} - ${current.FLOOR_NAME}`,
      path: `${sharePath}#/map?type=1&poiId=${encodeURIComponent(current.POI_ID)}&t=${Date.now()}`,
      imageUrl: "",
      poi: current,
    });
    emit("share", current);
  } catch (error) {
    console.error('POI share failed', error);
    showMessage(error?.code === 'WECHAT_MINI_PROGRAM' ? error.message : t('poiShare.failed'));
  } finally {
    sharing.value = false;
  }
};

const goHere = () => {
  window.dispatchEvent(
    new CustomEvent("map-poi-detail.goto", {
      detail: {
        poi: poi.value,
        returnState: { component: "map-poi-detail", poi: poi.value },
      },
    }),
  );
};

onMounted(() => {
  resizeObserver = new ResizeObserver(syncSummaryHeight);
  if (domRef.value) resizeObserver.observe(domRef.value);
});

onUnmounted(() => {
  resizeObserver?.disconnect();
  window.clearTimeout(messageTimer);
  bottomStore.reset("map-poi-detail");
  marker?.remove?.();
});

defineExpose({
  get visible() {
    return visible.value;
  },
  show,
  hide,
  close,
});
</script>

<style scoped lang="less">
.brtcc-map-poi-detail {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 100;
  border-radius: 8px 8px 0 0;
  background: #ffffff;
  box-shadow: var(--brt-box-shadow);
  opacity: 0;
  visibility: hidden;
  pointer-events: none;
  height: auto;
  transform: translateY(100%);
  transition:
    transform 0.15s linear,
    opacity 0.15s linear;

  &.visible {
    opacity: 1;
    visibility: visible;
    pointer-events: auto;
    transform: translateY(0);
  }

}

.poi-summary {
  --poi-blue: #1492ff;
  position: relative;
  padding: 0 12px calc(16px + env(safe-area-inset-bottom, 0px));
  color: #333;

  button {
    padding: 0;
    border: 0;
    background: transparent;
    color: inherit;
  }
}

.poi-summary .summary-close {
  position: absolute;
  top: 5px;
  right: 5px;
  display: grid;
  width: 24px;
  height: 24px;
  place-items: center;
  border-radius: 50%;
  background: #f0f0f0;
  color: #808080;
  font-size: 12px;
}

.summary-content {
  display: flex;
  align-items: center;
  gap: 14px;
  min-height: 121px;
  padding: 15px 4px 18px;
  box-sizing: border-box;
}

.summary-image {
  display: grid;
  width: 65px;
  height: 65px;
  flex: 0 0 65px;
  place-items: center;
  overflow: hidden;
  border-radius: 50%;
  background: #e9f4ff;
  color: var(--poi-blue);
  font-size: 24px;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
}

.summary-copy {
  flex: 1;
  min-width: 0;

  h2 {
    margin: 0 27px 5px 0;
    overflow: hidden;
    color: #090909;
    font-size: 15px;
    font-weight: 700;
    line-height: 20px;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
}

.summary-meta,
.summary-tags,
.summary-tools,
.summary-distance {
  display: flex;
  align-items: center;
}

.summary-meta {
  gap: 6px;
  min-height: 20px;
}

.summary-tags {
  flex: 1;
  flex-wrap: wrap;
  gap: 4px 6px;
  min-width: 0;
  font-size: 11px;
}

.summary-category,
.summary-tag {
  padding: 1px 5px;
  border-radius: 3px;
  background: #e5f2ff;
  color: var(--poi-blue);
}

.summary-category {
  background: #fff3e5;
  color: #ff8b24;
}

.summary-distance {
  gap: 3px;
  color: #999;
  white-space: nowrap;
}

.summary-tools {
  flex: 0 0 auto;
  gap: 8px;

  button {
    display: grid;
    width: 24px;
    height: 24px;
    place-items: center;
    border-radius: 50%;
    font-size: 15px;
  }

  .summary-collect {
    background: #e5f2ff;
    color: var(--poi-blue);
  }

  .summary-share {
    background: #fff3e5;
    color: #ff8b24;
  }
}

.summary-description {
  display: -webkit-box;
  margin: 4px 0 0;
  overflow: hidden;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  color: #999;
  font-size: 12px;
  line-height: 18px;
  overflow-wrap: anywhere;
}

.summary-actions {
  display: flex;
  align-items: center;
  gap: 10px;
  border-top: 1px solid #f0f0f0;
  padding: 15px 5px 9px;
}

.summary-actions .summary-secondary {
  display: flex;
  width: 40px;
  flex: 0 0 40px;
  flex-direction: column;
  align-items: center;
  gap: 3px;
  font-size: 13px;

  i { font-size: 18px; }
  &.collected i { color: var(--poi-blue); }
}

.summary-actions .summary-primary {
  display: flex;
  height: 40px;
  flex: 1 1 0;
  align-items: center;
  justify-content: center;
  gap: 8px;
  border: 1px solid var(--poi-blue);
  border-radius: 10px;
  background: var(--poi-blue);
  color: #fff;
  font-size: 14px;
  font-weight: 600;
  box-sizing: border-box;

  i { font-size: 22px; }

  &.outlined {
    background: #fff;
    color: var(--poi-blue);
    font-weight: 400;
  }
}


.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>

<style lang="less">
.map-poi-detail-marker-zindex {
  z-index: 9 !important;
}

.map-poi-detail-marker {
  display: block;
  width: 0;
  height: 0;
  z-index: 98 !important;

  > i {
    position: absolute;
    left: 50%;
    bottom: -4px;
    display: block;
    width: 45px;
    height: 55px;
    background: url("@/assets/map/selected.png") center bottom no-repeat;
    background-size: auto 100%;
    transform: translateX(-50%);
  }
}
</style>
