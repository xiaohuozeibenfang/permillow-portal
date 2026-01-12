import {RouteRecordRaw} from "vue-router";
import {useMenuStore} from "@/store/modules/menu";
import router from "./index";
import {whiteList} from "@/config";
import {redirectSsoLogin} from "@/utils";
import axios from 'axios';
import {useUserStore} from "@/store/modules/user";

let isProcessing = false; // 防止并发处理
let currentCode = ''; // 当前处理的code

router.beforeEach(async (to, from, next) => {
    const userStore = useUserStore();
    // 1. 白名单直接放行
    if (whiteList.includes(to.path)) {
        return next();
    }
    // 2. 检查本地Token
    const accessToken = userStore.getAccessToken();
    if (accessToken) {
        return handleMenuRouting(next, to);
    }
    // 3. 获取URL中的code参数
    const urlCode = getUrlParam('code');
    // 4. 防重复处理机制
    if (isProcessing) return next(false); // 中断当前导航
    if (!urlCode) {
        redirectSsoLogin(to.fullPath);
        return next(false);
    }
    // 5. 状态锁
    isProcessing = true;
    try {
        // 5.1 检查code有效性
        if (urlCode === currentCode) {
            redirectSsoLogin(to.fullPath);
            return next(false);
        }
        // 5.2 获取Token
        currentCode = urlCode;
        const res = await axios.get(`${import.meta.env.VITE_PERMILLOW_BASE}/sso/access-token?code=${urlCode}`);
        if(res.data.code == 200){
            // 5.3 存储Token
            userStore.setUserInfoToken(res.data.data)
        }else{
            alert(res.data.msg);
            window.location.href = import.meta.env.VITE_SSO_SERVER_URL;
            return;
        }
        // 5.4 立即清理URL参数
        cleanCodeFromUrl();
        // 5.5 处理菜单路由
        return handleMenuRouting(next, to, true);
    } catch (error) {
        redirectSsoLogin(to.fullPath);
        return next(false);
    } finally {
        isProcessing = false;
        currentCode = '';
    }
});

// 处理菜单路由加载
const handleMenuRouting = (next: Function, to: Function, replace = false) => {
    const menuStore = useMenuStore();
    if (!menuStore.menusList.length) {
        menuStore.getMenus().then(menusList => {
            menusList.forEach(item => {
              if (item.meta.isFull) {
                router.addRoute(item as unknown as RouteRecordRaw);
              } else {
                router.addRoute("layout", item as unknown as RouteRecordRaw);
              }
            });
            next({...to, replace});
        });
    } else {
        next();
    }
};

const cleanCodeFromUrl = () => {
    var url = new URL(window.location.href);
    url.searchParams.delete('code');
    window.location.href = url.toString();
};

function getUrlParam(name: string) {
    var query = window.location.search.substring(1);
    var vars = query.split("&");
    for (var i = 0; i < vars.length; i++) {
        var pair = vars[i].split("=");
        if (pair[0] == name) {
            return pair[1];
        }
    }
    return null;
}

/**
 * @description 路由跳转错误
 * */
router.onError(error => {
    console.warn("路由错误", error.message);
});
