<template>
  <div class="layout-menu">
    <div class="logo">
<!--      <img src="../../assets/images/qianliLogo.png" alt="logo" className="logoImg" @click="gotoAppNav"/>-->
      <img src="../../assets/images/afariLogo.png" alt="logo" :className="collapsed?'logoImgMini':'logoImg'" @click="gotoAppNav" style="cursor:pointer;"/>
<!--      <div class="logoText" v-show="!collapsed">效能平台</div>-->
    </div>
    <a-menu
      theme="dark"
      mode="inline"
      v-model:openKeys="state.openKeys"
      :selected-keys="state.selectedKeys"
      @click="clickMenuItem"
    >
      <menu-item :menus="menus"></menu-item>
    </a-menu>
  </div>
</template>
<script lang="ts">
import { reactive, watch, onBeforeMount, computed } from "vue";
import { useRoute, useRouter } from "vue-router";
import MenuItem from "./menu-item.vue";
import { useMenuStore } from "@/store/modules/menu";

export default {
  name: "LayoutMenu",
  components: {
    MenuItem
  },
  props: {
    collapsed: {
      // 侧边栏菜单是否收起
      required: true,
      type: Boolean
    }
  },
  setup() {
    const route = useRoute();
    const router = useRouter();
    const menuStore = useMenuStore();

    const state = reactive({
      openKeys: [] as string[],
      selectedKeys: [] as string[]
    });

    const menus = computed(() => menuStore.showMenuListGet);

    // 点击菜单
    const clickMenuItem = ({ key }: { key: string }) => {
      router.push({ path: key });
    };

    // 监听路由菜单的变化
    const setMenuKey = () => {
      route.matched.forEach(item => {
        state.openKeys.push(item.path as string);
      });
      // let selectedKey = getSelectedKey(route.path,menuStore.allMenuListGet)
      // console.log(selectedKey)
      // state.selectedKeys = [selectedKey];

      let menu = findMenuByPath(route.path,menuStore.allMenuListGet)
      if(menu){
        let menuMeta = menu.meta
        if(menuMeta.isHide){
          state.selectedKeys = [menuMeta.selectedPath];
        }else{
          state.selectedKeys = [menu.path];
        }
      }
    };

    const findMenuByPath = (path: string, menuList: Menu.MenuOptions[]): Menu.MenuOptions | null => {
      for (const menu of menuList) {
        if (menu.path === path) {
          return menu;
        }

        if (menu.children && menu.children.length > 0) {
          const foundMenu = findMenuByPath(path, menu.children);
          if (foundMenu) {
            return foundMenu;
          }
        }
      }
      return null;
    };


//     const getSelectedKey = (path: string, menuList: Menu.MenuOptions[]): string => {
//       // 1. 首先检查是否直接命中菜单项
//       const matchedMenu = menuList.find(menu => menu.path === path);
//       if (matchedMenu) {
//         // 如果命中的菜单是隐藏的，则查找其父级
//         if (matchedMenu.meta?.isHide) {
//           // 查找父级菜单（需要从整个菜单树中查找）
//           for (const menu of menuList) {
//             if (menu.children?.some(child => child.path === path)) {
//               return menu.path;
//             }
//             // 递归查找更深层级的父级
//             const parentPath = findParentPath(path, menu.children || []);
//             if (parentPath) return parentPath;
//           }
//         }
//         return path; // 如果不是隐藏菜单，直接返回
//       }
//
//       // 2. 检查子菜单
//       for (const menu of menuList) {
//         if (menu.children) {
//           // 检查是否是直接子项
//           const childMatch = menu.children.find(child => child.path === path);
//           if (childMatch) {
//             // 如果子菜单是隐藏的，返回父级
//             if (childMatch.meta?.isHide) {
//               return menu.path;
//             }
//             return childMatch.path; // 正常情况
//           }
//
//           // 递归检查
//           const nestedMatch = getSelectedKey(path, menu.children);
//           if (nestedMatch) {
//             // 如果找到的匹配项是隐藏的，返回当前菜单
//             const foundItem = findMenuItem(nestedMatch, menu.children);
//             if (foundItem?.meta?.isHide) {
//               return menu.path;
//             }
//             return nestedMatch;
//           }
//         }
//       }
//
//       return path; // 默认返回
//     };
//
// // 辅助函数：查找菜单项的父级路径
//     const findParentPath = (childPath: string, menus: Menu.MenuOptions[]): string | undefined => {
//       for (const menu of menus) {
//         if (menu.children?.some(child => child.path === childPath)) {
//           return menu.path;
//         }
//         const found = findParentPath(childPath, menu.children || []);
//         if (found) return found;
//       }
//     };
//
// // 辅助函数：根据path查找菜单项
//     const findMenuItem = (path: string, menus: Menu.MenuOptions[]): Menu.MenuOptions | undefined => {
//       for (const menu of menus) {
//         if (menu.path === path) return menu;
//         if (menu.children) {
//           const found = findMenuItem(path, menu.children);
//           if (found) return found;
//         }
//       }
//     };

    const gotoAppNav = () => {
      window.location.href = `${import.meta.env.VITE_MICRO_APP_APP_NAV}`
    };

    onBeforeMount(setMenuKey);
    watch(route, setMenuKey);

    return {
      menus,
      state,
      clickMenuItem,
      gotoAppNav
    };
  }
};
</script>
<style lang="scss" scoped>
.logoImgMini{
  /* 最大宽度为容器宽度 */
  height: auto;     /* 高度自动保持比例 */
  width: auto;      /* 宽度自适应 */

  /* 或者设置固定最大尺寸 */
  max-width: 100px;
  max-height: 100px;
  /* 添加平滑过渡效果 */
  transition: all 0.3s ease;
}

.logoImg{
  /* 最大宽度为容器宽度 */
  height: auto;     /* 高度自动保持比例 */
  width: auto;      /* 宽度自适应 */

  /* 或者设置固定最大尺寸 */
  max-width: 200px;
  max-height: 100px;
  /* 添加平滑过渡效果 */
  transition: all 0.3s ease;
}
</style>
