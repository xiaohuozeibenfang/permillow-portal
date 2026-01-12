import { createRouter, createWebHistory, RouteRecordRaw } from "vue-router";


const routes: Array<RouteRecordRaw> = [
  {
    path: "/",
    redirect: "/permillow/appList"
  },
  {
    path: "/layout",
    name: "layout",
    component: () => import("@/layout/index.vue"),
    redirect: "/permillow/appList",
    children: []
  },
  {
    path: "/permillow/appList",
    name: "permillowAppList",
    component: () => import("@/views/permillow/appList/index.vue"),
  },
  {
    path: "/:pathMatch(.*)*",
    component: () => import("@/views/error/404.vue")
  }
]

const router = createRouter({
  history: createWebHistory(
      window.__POWERED_BY_QIANKUN__ ? '/permillow' : '/'
  ),
  routes
})


export default router