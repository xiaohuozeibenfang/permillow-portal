import axios from "axios";
import { message } from "ant-design-vue";
import { ResultData } from "./interface";
import { useUserStore } from "@/store/modules/user";
import {redirectSsoLogin} from "@/utils";

const userStore = useUserStore();

const service = axios.create({
  timeout: 60000
});

// 添加请求拦截器
service.interceptors.request.use(
  config => {
    config.headers = {
      'Authorization': userStore.getAccessToken(),//userStore.getUserToken(), // 示例，可替换为实际的 token
      'X-Requested-With': 'XMLHttpRequest',
      ...config.headers
    };
    return config;
  },
  error => {
    return Promise.reject(error);
  }
);

let tokenInvalidMessageShown = false;

// 添加响应拦截
service.interceptors.response.use(
  response => {
    const res = response.data;
    if (res.code === 200) {
      return Promise.resolve(res);
    }else if(res.code == 201){
      //未登录或已过期（无token，或者accessToken和refreshToken均已失效）
      if (!tokenInvalidMessageShown) {
        message.warning(res.message);
        tokenInvalidMessageShown = true;
      }
      userStore.resetUserInfoToken();
      redirectSsoLogin(window.location.pathname);
      return Promise.reject(res);
    }else if(res.code == 202){
      //accessToken已失效，refreshToken未失效，用于通知客户端刷新token
      if (!tokenInvalidMessageShown) {
        message.warning(res.message);
        tokenInvalidMessageShown = true;
      }
      let refreshToken = userStore.getRefreshToken()
      axios.get(`${import.meta.env.VITE_PERMILLOW_BASE}/sso/refresh-token?refreshToken=${refreshToken}`).then(refreshTokenRes=>{
        userStore.setUserInfoToken(refreshTokenRes.data.data)
        message.success("已自动刷新Token，即将刷新页面。");
        window.location.reload();
      }).catch(error => {
                if (error.response) {
                    // 服务器返回了错误状态码 (4xx, 5xx)
                    console.log('错误状态码:', error.response.status);
                } else if (error.request) {
                    // 请求已发出但没有收到响应
                    console.log('无响应 received:', error.request);
                } else {
                    // 其他错误
                    console.log('错误:', error.message);
                }
                userStore.resetUserInfoToken();
                redirectSsoLogin(window.location.pathname);
            });
      return Promise.reject(res);
    }else if(res.code == 203){
      //没有访问权限
      message.warning(res.message);
      return Promise.reject(res);
    }else {
      console.log(res)
      if(res.msg){
        message.warning(res.msg);
      }else if(res.message){
        message.warning(res.message);
      }else{
        message.warning('请求报错');
      }
      return Promise.reject(res);
    }
  },
  error => {
    console.error(error);
    message.error(error.message);
    return Promise.reject(error);
  }
);

class MockRequest {
  // get请求
  get<T>(url: string, params?: object, config?: object): Promise<ResultData<T>> {
    return service.get(url, {
      params,
      ...config
    });
  }
  // post请求
  post<T>(url: string, params?: object, config?: object): Promise<ResultData<T>> {
    return service.post(url, params, config);
  }
}

class PermillowRequest {
  // 定义 baseURL 为类的属性
  private baseURL: string;

  constructor() {
    // 从环境变量中获取 baseURL
    this.baseURL = import.meta.env.VITE_PERMILLOW_BASE;
  }

  // 定义 get 方法
  get<T>(path: string, params?: object, config?: object): Promise<ResultData<T>> {
    return service.get<ResultData<T>>(this.baseURL + path, {
      params,
      ...config
    })
  }

  post<T>(path: string, params?: object, config?: object): Promise<ResultData<T>> {
    return service.post(this.baseURL + path, params, config);
  }
}

export const mockRequest = new MockRequest();
export const permillowRequest = new PermillowRequest();