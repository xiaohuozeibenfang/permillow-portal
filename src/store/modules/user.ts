import { defineStore } from "pinia";
import piniaPersistConfig from "@/config/piniaPersist";
import {UserState} from "../interface";
import {redirectSsoLoginOut} from "@/utils";

export const useUserStore = defineStore({
  id: "user",
  state: (): UserState => ({
    userInfo: {}
  }),
  getters: {},
  actions: {
    setUserInfoToken(userInfoToken){
      localStorage.setItem(`accessToken${import.meta.env.VITE_SSO_CLIENT_ID}`, userInfoToken.accessToken);
      localStorage.setItem(`refreshToken${import.meta.env.VITE_SSO_CLIENT_ID}`, userInfoToken.refreshToken);
      this.userInfo = userInfoToken.tokenUser;
    },
    setAccessToken(accessToken){
      localStorage.setItem(`accessToken${import.meta.env.VITE_SSO_CLIENT_ID}`, accessToken);
    },
    setRefreshToken(refreshToken){
      localStorage.setItem(`refreshToken${import.meta.env.VITE_SSO_CLIENT_ID}`, refreshToken);
    },
    setUserInfo(userInfo) {
      this.userInfo = userInfo;
    },
    getAccessToken(){
      return localStorage.getItem(`accessToken${import.meta.env.VITE_SSO_CLIENT_ID}`);
    },
    getRefreshToken(){
      return localStorage.getItem(`refreshToken${import.meta.env.VITE_SSO_CLIENT_ID}`);
    },
    getUserInfo(){
      return this.userInfo;
    },
    resetUserInfoToken(){
      this.userInfo = {};
      localStorage.removeItem(`accessToken${import.meta.env.VITE_SSO_CLIENT_ID}`);
      localStorage.removeItem(`refreshToken${import.meta.env.VITE_SSO_CLIENT_ID}`);
    },
    /** 登出 */
    async logout() {
      this.resetUserInfoToken();
      redirectSsoLoginOut();
    },
  },
  persist: piniaPersistConfig("user")
});
