<template>
  <a-dropdown :trigger="['click']">
    <a-button size="small" type="primary">
      <span>更多</span>
      <down-outlined />
    </a-button>
    <template #overlay>
      <a-menu @click="condition">
        <a-menu-item key="refreshCurrent">刷新当前标签</a-menu-item>
        <a-menu-divider />
        <a-menu-item key="closeCurrent">关闭当前标签</a-menu-item>
        <a-menu-item key="closeLeft">关闭左侧</a-menu-item>
        <a-menu-item key="closeRight">关闭右侧</a-menu-item>
        <a-menu-item key="closeOther">关闭其他</a-menu-item>
        <a-menu-item key="closeAll">关闭全部</a-menu-item>
      </a-menu>
    </template>
  </a-dropdown>
</template>

<script setup lang="ts">
import { useRoute } from "vue-router";
import { useTabsStore } from "@/store/modules/tabs";
const emit = defineEmits(["condition"]);
const route = useRoute();
const tabsStore = useTabsStore();
const condition = (e: any) => {
  const index = tabsStore.tabsList.findIndex(item => {
    return item.path === route.fullPath;
  });
  emit("condition", e, index);
};
</script>

<style scoped lang="scss"></style>
