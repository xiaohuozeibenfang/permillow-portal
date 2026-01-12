<template>
  <a-layout class="layout">
    <!-- 侧边 -->
    <a-layout-sider :trigger="null" v-model:collapsed="collapsed" collapsible>
      <layout-menu :collapsed="collapsed"></layout-menu>
    </a-layout-sider>
    <a-layout>
      <!-- 头部 -->
      <a-layout-header class="right-header">
        <layout-header v-model:collapsed="collapsed"></layout-header>
      </a-layout-header>
      <!-- 内容 -->
      <a-layout-content class="layout-content">
        <breadcrumb/>
        <layout-tabs-view />
      </a-layout-content>
    </a-layout>
  </a-layout>
</template>
<script lang="ts">
import { ref } from "vue";
import layoutMenu from "./menu/menu.vue";
import layoutTabsView from "./tabs/tabs-view.vue";
import layoutHeader from "./header/header.vue";
import Breadcrumb from "@/layout/breadcrumb/breadcrumb.vue";
export default {
  components: {
    Breadcrumb,
    layoutMenu,
    layoutTabsView,
    layoutHeader
  },
  setup() {
    const collapsed = ref<boolean>(false);
    return {
      collapsed
    };
  }
};
</script>
<style lang="scss" scoped>
.layout {
  display: flex;
  height: 100%;
  overflow: hidden;
}

:deep(.right-header) {
  background: rgb(255, 255, 255);
  padding: 0;
  height: 55px;
  line-height: 55px;
}
</style>
