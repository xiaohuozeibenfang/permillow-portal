// 请求响应参数（不包含data）
import {Account} from "@/store/interface";

export interface Result {
  code: string | number;
  msg: string;
}

// 请求响应参数（包含data）
export interface ResultData<T = any> extends Result {
  data: T;
}

// 登录模块
// export namespace Login {
//   export interface ReqLoginForm {
//     username: string;
//     password: string;
//   }
//   export interface ResLogin {
//     token: string;
//   }
// }

export namespace Login {
  export interface ReqLogin {
    accountId: string;
    password: string;
  }
  export interface ResLogin {
    loginResult: boolean;
    loginMsg: string;
    account: Account;
    token: string;
  }
}