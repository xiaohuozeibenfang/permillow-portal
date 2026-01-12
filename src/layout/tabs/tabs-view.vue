<template>
  <div class="tabs-view">
<!--    <a-tabs-->
<!--      :active-key="activeKey"-->
<!--      type="editable-card"-->
<!--      :tab-bar-gutter="6"-->
<!--      @tab-click="tabClick"-->
<!--      @edit="deltab"-->
<!--      hide-add-->
<!--      class="tabs"-->
<!--    >-->
<!--      <a-tab-pane :key="item.path" v-for="(item, index) in tabsList" :closable="item.closable">-->
<!--        <template #tab>-->
<!--          <a-dropdown :trigger="['contextmenu']">-->
<!--            <div style="display: inline-block">{{ item.title }}</div>-->
<!--            <template #overlay>-->
<!--              <a-menu @click="condition($event, index)">-->
<!--                <a-menu-item key="closeCurrent">关闭当前标签</a-menu-item>-->
<!--                <a-menu-item key="closeLeft">关闭左侧</a-menu-item>-->
<!--                <a-menu-item key="closeRight">关闭右侧</a-menu-item>-->
<!--                <a-menu-item key="closeOther">关闭其他</a-menu-item>-->
<!--                <a-menu-item key="closeAll">关闭全部</a-menu-item>-->
<!--              </a-menu>-->
<!--            </template>-->
<!--          </a-dropdown>-->
<!--        </template>-->
<!--      </a-tab-pane>-->
<!--      <template #rightExtra>-->
<!--        <more-button @condition="condition"></more-button>-->
<!--      </template>-->
<!--    </a-tabs>-->
    <div class="tabs-view-content">
      <router-view v-slot="{ Component }" :key="route.fullPath">
        <transition name="fade-transform" mode="out-in" appear>
          <keep-alive :include="keepAliveName">
            <component :is="Component" :key="route.fullPath" v-if="isRouterShow" />
          </keep-alive>
        </transition>
      </router-view>
    </div>
  </div>
</template>
<script lang="ts">
import { defineComponent, watch, ref, computed, nextTick } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useTabsStore } from "@/store/modules/tabs";
import { useKeepAliveStore } from "@/store/modules/keepAlive";
import { HOME_URL } from "@/config";

import MoreButton from "./components/MoreButton.vue";
export default defineComponent({
  name: "LayoutTabs",
  components: {
    MoreButton
  },
  setup() {
    // router
    const route = useRoute();
    const router = useRouter();
    // store
    const tabsStore = useTabsStore();
    const keepAliveStore = useKeepAliveStore();
    // 标签页列表
    const tabsList = computed(() => tabsStore.tabsList);
    // 缓存的路由组件列表
    const keepAliveName = computed(() => keepAliveStore.keepAliveName);

    // 激活的tab
    const activeKey = computed(() => tabsStore.getCurrentTab?.path);

    // 刷新页面方法
    const isRouterShow = ref(true);
    const refreshCurrentPage = (val: boolean) => (isRouterShow.value = val);
    const refresh = () => {
      setTimeout(() => {
        keepAliveStore.removeKeepAliveName(route.name as string);
        refreshCurrentPage(false);
        nextTick(() => {
          keepAliveStore.addKeepAliveName(route.name as string);
          refreshCurrentPage(true);
        });
      }, 0);
    };

    watch(
      route,
      () => {
        const tabsParams = {
          path: route.fullPath,
          name: route.name as string,
          title: route.meta.title as string,
          closable: !route.meta.isAffix
        };
        tabsStore.addTabs(tabsParams);
        route.meta.isKeepAlive && keepAliveStore.addKeepAliveName(route.name as string);
      },
      { immediate: true }
    );

    // tab点击
    const tabClick = (targetKey: string) => {
      if (route.fullPath !== targetKey) {
        router.push(targetKey);
      }
    };
    // 删除tab
    const deltab = (targetKey: string, action: string) => {
      if (action === "remove") {
        const name = tabsStore.tabsList.filter(item => item.path == targetKey)[0].name || "";
        keepAliveStore.removeKeepAliveName(name);
        tabsStore.removeTabs(targetKey as string, targetKey == route.fullPath);
      }
    };

    // 条件删除
    const condition = ({ key }: { key: string }, index: number) => {
      switch (key) {
        case "refreshCurrent":
          refresh();
          break;
        case "closeCurrent":
          if (route.meta.isAffix) return;
          tabsStore.removeTabs(route.fullPath);
          break;
        case "closeLeft":
          tabsStore.closeLeftTabs(index);
          break;
        case "closeRight":
          tabsStore.closeRightTabs(index);
          break;
        case "closeOther":
          tabsStore.closeMultipleTab(route.fullPath);
          break;
        case "closeAll":
          tabsStore.closeMultipleTab();
          router.push(HOME_URL);
          break;
        default:
          console.log("没有这个选项");
      }
    };

    return {
      route,
      activeKey,
      tabClick,
      deltab,
      condition,
      tabsList,
      keepAliveName,
      isRouterShow,
    };
  }
});
</script>

<style lang="scss" scoped>
.tabs-view {
  border-top: 1px solid #eee;
  :deep(.tabs) {
    padding: 0 13px;
    background-color: #fff;

    .ant-tabs-nav {
      margin: 0;
      user-select: none;
    }

    .ant-tabs-tab {
      padding: 8px 12px;
      border: none;
      background: none;
      transition: none;
    }

    .ant-tabs-tab-active {
      border-bottom: 2px solid #1890ff !important;
      .ant-tabs-tab-remove {
        color: #1890ff;
      }
    }
    .ant-tabs-tab-remove {
      display: flex;
      padding: 0;
      margin: 0;
      .anticon-close {
        margin-left: 8px;
      }
      :hover {
        color: #1890ff;
      }
    }
  }
}
.tabs-view-content {
  //height: calc(100vh - 102px);
  height: calc(100vh - 60px);
  overflow: auto;
}
</style>
