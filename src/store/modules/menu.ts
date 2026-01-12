import { defineStore } from "pinia";
// import { getMenus } from "@/api/modules/account";
import {generateRouter, getAllMenuList} from "@/utils";
import { MeunState } from "../interface";
import { getShowMenuList } from "@/utils";
import {menus} from "@/mock/user";

export const useMenuStore = defineStore({
  id: "menu",
  state: (): MeunState => ({
    menusList: []
  }),
  getters: {
    // 菜单权限列表 ==> 左侧菜单栏渲染，需要剔除 isHide == true
    showMenuListGet: state => getShowMenuList(state.menusList),
    allMenuListGet: state => getAllMenuList(state.menusList)
  },
  actions: {
    /** 获取侧边栏菜单 */
    getMenus() {
      return new Promise((resolve, reject) => {
        this.menusList = generateRouter(menus);
        resolve(this.menusList);
      });
      // const { data } = await getMenus();
      // this.menusList = generateRouter(data);

    }
  }
});
