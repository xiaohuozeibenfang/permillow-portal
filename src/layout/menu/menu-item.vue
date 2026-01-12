<template>
  <template v-for="item in menus" :key="item.path">
    <!-- 目录 -->
    <template v-if="item.children && item.children.length">
      <a-sub-menu :key="item.path">
        <template #icon>
          <component :is="item.meta.icon"></component>
        </template>
        <template #title>
          <span>{{ item.name }}</span>
        </template>
        <template #default>
          <!-- 递归生成菜单 -->
          <meun-item :menus="item.children"></meun-item>
        </template>
      </a-sub-menu>
    </template>
    <!-- 菜单 -->
    <template v-else>
      <a-menu-item :key="item.path">
        <template #icon>
          <component :is="item.meta.icon"></component>
        </template>
        <span>{{ item.name }}</span>
      </a-menu-item>
    </template>
  </template>
</template>

<script lang="ts">
import { type PropType } from "vue";
import { RouteRecordRaw } from "vue-router";

export default {
  name: "MeunItem",
  props: {
    menus: {
      type: Array as PropType<RouteRecordRaw[]>,
      default: () => []
    }
  }
};
</script>

<style scoped></style>
