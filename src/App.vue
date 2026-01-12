<template>
  <a-config-provider :locale="locale"
    :theme="{
      token: {
        colorPrimary: '#db0052',
      },
    }">
    <router-view></router-view>
  </a-config-provider>
</template>
<script lang="ts">
import { ConfigProvider } from "ant-design-vue";
import zhCN from "ant-design-vue/es/locale/zh_CN";

export default {
  components: {
    [ConfigProvider.name]: ConfigProvider
  },
  setup() {
    console.log('当前环境配置信息:', import.meta.env);
    return {
      locale: zhCN
    };
  }
};
</script>

<style scoped></style>
