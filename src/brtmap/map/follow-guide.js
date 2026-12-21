import { Math as BrtMath } from "brt-utils";

const defaultRadius = 6;
const beaconThreshold = -72;
const switchDelay = 5000;

function getFloorMismatch(point, floor, floorId, buildingId) {
  if (buildingId && point.poi.BUILDING_ID && String(buildingId) !== String(point.poi.BUILDING_ID)) return "建筑不匹配";
  const matches = floorId && point.poi.FLOOR_ID
    ? String(floorId) === String(point.poi.FLOOR_ID)
    : floor != null && String(point.poi.FLOOR_NUMBER) === String(floor);
  return matches ? "" : "楼层不匹配";
}

export function bindFollowGuide({ map, location, points, getPlaybackBlockReason, onSelect, getPlayingPoint, getActiveAudioSource, debug }) {
  const markers = new Map();
  let nearestPoint = null;
  let latestPosition;
  let pendingSwitch = null;

  function getCenter(point) {
    return map.mercatorToLngLat?.(point.x, point.y);
  }

  function highlight(point) {
    for (const [guide, marker] of markers) {
      if (guide === point) marker.addClass("playing");
      else marker.removeClass("playing");
    }
  }

  function clearMarkers() {
    for (const marker of markers.values()) marker.remove();
    markers.clear();
  }

  function syncMarkers(floorInfo = map.getCurrentFloorInfo?.()) {
    clearMarkers();
    const Marker = window.brtmap?.Symbol?.DivMarker;
    if (!Marker || !floorInfo) return;

    for (const point of points) {
      if (getFloorMismatch(point, floorInfo.floorNumber, floorInfo.floorID, floorInfo.buildingID)) continue;
      const center = getCenter(point);
      if (!center) continue;
      const marker = new Marker({
        content: "<i></i>",
        className: "map-follow-guide-marker",
        clickable: false,
      }).addTo(map);
      marker.setCoords(center, floorInfo.floorNumber ?? floorInfo.floorID, floorInfo.buildingID);
      markers.set(point, marker);
    }
    highlight(getPlayingPoint());
  }

  function cancelPendingSwitch() {
    if (!pendingSwitch) return;
    globalThis.clearTimeout(pendingSwitch.timer);
    pendingSwitch = null;
  }

  function updatePendingSwitch(activeAudioSource) {
    const from = activeAudioSource ?? pendingSwitch?.from;
    if (!from || !nearestPoint || nearestPoint.src === from) {
      cancelPendingSwitch();
      return false;
    }

    if (!pendingSwitch || pendingSwitch.to !== nearestPoint || pendingSwitch.from !== from) {
      cancelPendingSwitch();
      const nextSwitch = { from, to: nearestPoint, ready: false, timer: null };
      pendingSwitch = nextSwitch;
      nextSwitch.timer = globalThis.setTimeout(() => {
        nextSwitch.ready = true;
        onLocation(latestPosition);
      }, switchDelay);
    }
    return !pendingSwitch.ready;
  }

  function onLocation(position) {
    latestPosition = position;
    const floor = position?.floor;
    const hasFloor = floor != null && floor !== "all";
    const hasCoords = Number.isFinite(position?.x) && Number.isFinite(position?.y);
    const invalidPosition = !hasFloor ? "定位未上报具体楼层" : hasCoords ? "" : "定位坐标无效";
    nearestPoint = null;
    if (invalidPosition) cancelPendingSwitch();
    if (invalidPosition && !debug) return;

    const floorInfo = hasFloor ? map.getFloorInfoByIndex?.(floor) : null;
    const floorId = floorInfo?.floorID;
    const buildingId = position?.buildingID ?? floorInfo?.buildingID;
    let nearestDistance = Infinity;
    let nearestDiagnostic;
    const diagnostics = debug ? [] : null;
    for (const point of points) {
      const reason = invalidPosition || getFloorMismatch(point, floor, floorId, buildingId);
      if (reason && !diagnostics) continue;

      const distance = hasCoords ? BrtMath.Distance(position, point) : null;
      diagnostics?.push({
        讲解点ID: point.id,
        讲解点名称: point.poi.NAME,
        讲解点楼层: point.poi.FLOOR_NUMBER ?? null,
        讲解点楼层ID: point.poi.FLOOR_ID ?? null,
        讲解点建筑ID: point.poi.BUILDING_ID ?? null,
        实际距离: distance,
        触发半径: point.radius || defaultRadius,
        结果: reason || "不是最近的讲解点",
      });
      if (!reason && distance < nearestDistance) {
        nearestPoint = point;
        nearestDistance = distance;
        if (diagnostics) nearestDiagnostic = diagnostics[diagnostics.length - 1];
      }
    }

    let blocked = invalidPosition || getPlaybackBlockReason(nearestPoint) ||
      (!nearestPoint && "当前楼层没有讲解点");
    if (!blocked && nearestDistance >= (nearestPoint.radius || defaultRadius)) blocked = "距离未小于触发半径";
    const activeAudioSource = getActiveAudioSource();
    const waitingToSwitch = updatePendingSwitch(activeAudioSource);
    if (!blocked && waitingToSwitch) blocked = "等待最近讲解点保持 5 秒";
    if (!blocked && nearestPoint.src === activeAudioSource) blocked = "最近讲解点音频正在加载或播放";

    if (diagnostics) {
      const result = blocked || "触发播放";
      if (nearestDiagnostic) nearestDiagnostic.结果 = result;
      globalThis.console.info("[跟随播] 定位触发判定", {
        定位楼层: floor ?? null,
        定位楼层ID: floorId ?? null,
        定位建筑ID: buildingId ?? null,
        结果: result,
        最近讲解点ID: nearestPoint?.id ?? null,
        选中的讲解点ID: blocked ? null : nearestPoint.id,
        讲解点: diagnostics,
      });
    }
    if (!blocked) {
      cancelPendingSwitch();
      onSelect(nearestPoint);
    }
  }

  function onBeacons(event) {
    const point = nearestPoint;
    if (pendingSwitch && !pendingSwitch.ready) return;
    if (!point?.beacon || getPlaybackBlockReason(point) || getActiveAudioSource()) return;
    const beacons = event?.beacons ?? event;
    if (!Array.isArray(beacons)) return;

    if (beacons.some(({ major, minor, rssi }) => rssi > beaconThreshold && point.beacon === `${major}_${minor}`)) {
      cancelPendingSwitch();
      onSelect(point);
    }
  }

  const onBuildingChanged = () => syncMarkers();

  map.on("floorChanged", syncMarkers);
  map.on("buildingChanged", onBuildingChanged);
  location.on("location", onLocation);
  location.on("beacons.cache", onBeacons);
  location.on("beacons", onBeacons);
  syncMarkers();

  return {
    highlight,
    onLocation,
    showOnMap(point) {
      const center = getCenter(point);
      const { floorNumber, floorID, buildingID } = map.getCurrentFloorInfo?.() ?? {};
      const move = () => {
        if (getPlayingPoint() === point && center) map.flyTo?.({ center });
      };
      if (point.poi.FLOOR_NUMBER != null && getFloorMismatch(point, floorNumber, floorID, buildingID)) {
        map.setFloor?.({ floor: point.poi.FLOOR_NUMBER, buildingID: point.poi.BUILDING_ID }, move);
      } else {
        move();
      }
    },
    dispose() {
      cancelPendingSwitch();
      map.off("floorChanged", syncMarkers);
      map.off("buildingChanged", onBuildingChanged);
      location.off("location", onLocation);
      location.off("beacons.cache", onBeacons);
      location.off("beacons", onBeacons);
      clearMarkers();
    },
  };
}
