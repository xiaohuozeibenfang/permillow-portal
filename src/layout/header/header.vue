<template>
  <div class="layout-header">
    <div class="header-left">
      <MenuFoldOutlined class="icon-style" @click="$emit('update:collapsed', !collapsed)" />
    </div>
    <div class="header-right">
      <Avatar></Avatar>
    </div>
  </div>
</template>

<script lang="ts">
import Avatar from "./components/avatar.vue";
import { MenuFoldOutlined } from "@ant-design/icons-vue";
export default {
  name: "LayoutHeader",
  components: {
    Avatar,
    MenuFoldOutlined
  },
  props: {
    collapsed: {
      required: true,
      type: Boolean
    }
  },
  emits: ["update:collapsed"],
  setup() {
    return {};
  }
};
</script>

<style lang="scss" scoped>
.layout-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 16px;
  height: 56px;
  background: #fff;
  box-shadow: 0 1px 4px rgba(0, 21, 41, 0.08);
  border-bottom: 1px solid #f0f0f0;


  .header-left {
    display: flex;
    align-items: center;
    min-width: 32px;
    margin-right: 12px;

    .icon-style {
      font-size: 18px;
      color: rgba(0, 0, 0, 0.65);
      cursor: pointer;
      transition: color 0.3s;

      &:hover {
        color: #1890ff;
      }
    }
  }

  .header-center {
    flex: 1;
    display: flex;
    height: 100%;
    margin-left: 8px;
  }

  .header-right {
    display: flex;
    align-items: center;
    margin-left: auto;
  }
}
</style>