export const routes = [
  {
    path: "/",
    redirect: "/map",
  },
  {
    path: "/map",
    component: () => import("@/views/map/Index.vue"),
  },
  {
    path: "/collection",
    component: () => import("@/views/collection/Index.vue"),
  },
  {
    path: "/:pathMatch(.*)*",
    redirect: "/map",
  },
];
