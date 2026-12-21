import request from "@/api/request";

function guidePointPath(productId) {
  return `/c-client/h5-template/product/${encodeURIComponent(productId)}/guide-explain/guide-point`;
}

const guideLists = new Map();

export function getFollowGuidePoints(productId) {
  if (!productId) return Promise.reject(new Error("Missing c-client product configuration"));

  const cached = guideLists.get(productId);
  if (cached && Date.now() < cached.expires) return cached.promise;

  const entry = { expires: Infinity };
  entry.promise = request(`${guidePointPath(productId)}/list`).then((response) => {
    if (response?.code !== 0 || !Array.isArray(response.result)) {
      throw new Error(response?.message || "Invalid guide point list");
    }
    entry.expires = Date.now() + 30000;
    return response.result;
  }).catch((error) => {
    guideLists.delete(productId);
    throw error;
  });
  guideLists.set(productId, entry);
  return entry.promise;
}

export function reportGuideAudioPlayed(productId, pointId) {
  return request(`${guidePointPath(productId)}/${encodeURIComponent(pointId)}/audio/played-report`);
}
