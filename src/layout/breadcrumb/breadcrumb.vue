<template>
  <a-breadcrumb class="breadcrumb" :routes="breadcrumbRoutes">
    <template #itemRender="{ route, routes }">
      <span v-if="isLastItem(routes, route)">
        {{ route.name }}
      </span>
      <router-link v-else :to="route.path">
        {{ route.name }}
      </router-link>
    </template>
  </a-breadcrumb>
</template>

<script lang="ts" setup>
import {computed} from 'vue';
import {useRoute} from 'vue-router';

interface BreadcrumbRoute {
  path: string;
  name: string;
  children?: BreadcrumbRoute[];
}

const route = useRoute();

// 生成面包屑路由
const breadcrumbRoutes = computed(() => {
  const matched = route.matched.filter(item => item.name && item.name != 'layout');
  return matched.map(item => ({
    path: item.path,
    name: String(item.name),
    children: item.meta?.children
  }));
});

// 检查是否是最后一项
const isLastItem = (routes: BreadcrumbRoute[], currentRoute: BreadcrumbRoute) => {
  return routes.indexOf(currentRoute) === routes.length - 1;
};
</script>

<style scoped>
.breadcrumb {
  padding-top: 16px;
  padding-left: 16px;
}
</style>