import {qiankunWindow} from "vite-plugin-qiankun/dist/helper";

/**
 * @desc: 解析路由
 * @param { Array } routerMap 后台返回的路由表
 * @return 返回
 */
const modules = import.meta.glob("../views/**/*.vue");
export const generateRouter = (routerMap: any) => {
  return routerMap.map((item: any) => {
    const currentRouter: any = {
      path: item.path,
      name: item.name,
      meta: item.meta,
      redirect: item.redirect
    };
    if(item.component){
      if (typeof item.component == "string") {
        currentRouter.component = modules[`../views${item.component}.vue`];
      }else{
        currentRouter.component = item.component;
      }
    }
    // 是否存在子路由
    item?.children?.length && (currentRouter.children = generateRouter(item.children));
    return currentRouter;
  });
};

/**
 * @description 使用递归过滤出需要渲染在左侧菜单的列表 (需剔除 isHide == true 的菜单)
 * @param {Array} menuList 菜单列表
 * @returns {Array}
 * */
export function getShowMenuList(menuList: Menu.MenuOptions[]) {
  let newMenuList: Menu.MenuOptions[] = JSON.parse(JSON.stringify(menuList));
  return newMenuList.filter(item => {
    item.children?.length && (item.children = getShowMenuList(item.children));
    return !item.meta?.isHide;
  });
}

export function getAllMenuList(menuList: Menu.MenuOptions[]) {
  let newMenuList: Menu.MenuOptions[] = JSON.parse(JSON.stringify(menuList));
  return newMenuList;
}

export const redirectSsoLogin = (fullPath:string) =>{
  const baseUrl = window.location.origin;
  const fullUrl = `${baseUrl}${fullPath}`;
  let ssoClientId = import.meta.env.VITE_SSO_CLIENT_ID;
  let ssoServerUrl = import.meta.env.VITE_SSO_SERVER_URL;
  window.location.href = ssoServerUrl+"/sso/login?client_id="+ssoClientId+"&redirect_uri="+encodeURIComponent(fullUrl);
}

export const redirectSsoLoginOut = () =>{
  let ssoServerUrl = import.meta.env.VITE_SSO_SERVER_URL;
  window.location.href = ssoServerUrl+"/sso/logout?redirect_uri="+window.location.href;
}

export const getRoutePath = (routePath:string) => {
  if(qiankunWindow.__POWERED_BY_QIANKUN__){
    return '/permillow' + routePath;
  }
  return routePath
}

export const formatDateTime = (dateTime: string | Date | undefined) => {
  if (!dateTime) return "-";
  try {
    const date = new Date(dateTime);
    // 验证日期有效性
    if (isNaN(date.getTime())) return "-";
    return date.toLocaleString("zh-CN", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit"
    }).replace(/\//g, "-");
  } catch (error) {
    return "-";
  }
};

const convertTimeStrToSeconds = (timeStr: string): number => {
  try {
    const [hours, minutes, seconds] = timeStr.split(':').map(Number);
    // 校验时间格式是否合法（可选，根据接口返回的可靠性决定）
    if (
        isNaN(hours) || isNaN(minutes) || isNaN(seconds) ||
        hours < 0 || hours > 23 ||
        minutes < 0 || minutes > 59 ||
        seconds < 0 || seconds > 59
    ) {
      throw new Error('时间格式不合法');
    }
    return hours * 3600 + minutes * 60 + seconds;
  } catch (error) {
    console.error('解析时间字符串失败：', error);
    return 0;
  }
};

export const checkPreReleaseWindowPeriod = (
    startTimeStr: string,
    endTimeStr: string
): boolean => {
  // 若时间字符串为空，直接返回false
  if (!startTimeStr || !endTimeStr) {
    return false;
  }

  // 转换为总秒数
  const startTimeSec = convertTimeStrToSeconds(startTimeStr);
  const endTimeSec = convertTimeStrToSeconds(endTimeStr);
  // 获取当前本地时间的总秒数
  const now = new Date();
  const nowSec = now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds();

  let inPeriod = false;
  if (startTimeSec < endTimeSec) {
    // 开始时间早于结束时间（非跨天）：[开始, 结束)
    inPeriod = (nowSec >= startTimeSec) && (nowSec < endTimeSec);
  } else {
    // 开始时间晚于结束时间（跨天）：>=开始 或 <结束
    inPeriod = (nowSec >= startTimeSec) || (nowSec < endTimeSec);
  }

  return inPeriod;
};