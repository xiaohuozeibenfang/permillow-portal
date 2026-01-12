import { createRouter, createWebHistory, RouteRecordRaw } from "vue-router";


const routes: Array<RouteRecordRaw> = [
  {
    path: "/",
    redirect: "/permissionManage/appList"
  },
  {
    path: "/layout",
    name: "layout",
    component: () => import("@/layout/index.vue"),
    redirect: "/permissionManage/appList",
    children: []
  },
  {
    path: "/permillow/permissionManage/appList",
    name: "permillowAppList",
    component: () => import("@/views/permillow/permissionManage/appList/index.vue"),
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