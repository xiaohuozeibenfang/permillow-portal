<template>
  <div>
    <a-dropdown :trigger="['click']" placement="bottomRight">
      <a-avatar>{{ userStore.getUserInfo().name }}</a-avatar>
      <template #overlay>
        <a-menu @click="onClick">
          <!--          <a-menu-item key="home"> 首页 </a-menu-item>-->
          <!--          <a-menu-divider />-->
          <a-menu-item key="logout"> 退出登录</a-menu-item>
        </a-menu>
      </template>
    </a-dropdown>
  </div>
</template>
<script lang="ts">
import {computed, createVNode} from "vue";
import {useRouter} from "vue-router";
import {useUserStore} from "@/store/modules/user";
import {message, Modal} from "ant-design-vue";
import {ExclamationCircleOutlined} from "@ant-design/icons-vue";
import {HOME_URL} from "@/config";
import {getRoutePath} from "@/utils";

export default {
  setup() {
    const router = useRouter();
    const userStore = useUserStore();

    const currentUser = userStore.getUserInfo().account

    const checkContainUser = computed(() => {
      let users = ['0060524', '0060523', '0060522', '0060644', '0060369', '0060402'];
      return users.includes(currentUser);
    });

    // 退出登录
    const logout = () => {
      Modal.confirm({
        title: "温馨提示",
        icon: createVNode(ExclamationCircleOutlined),
        content: "是否确认退出登录？",
        okText: "确认",
        cancelText: "取消",
        onOk: () => {
          userStore.logout();
          message.success("退出登录成功！");
        }
      });
    };

    const onClick = ({key}: { key: string }) => {
      switch (key) {
        case "home":
          router.replace(HOME_URL);
          break;
        case "logout":
          logout();
          break;
        default:
          return console.log("没有这个选项");
      }
    };
    return {
      onClick,
      userStore,
      checkContainUser,
    };
  }
};
</script>
<style></style>
