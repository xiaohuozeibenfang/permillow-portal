// import {mockRequest} from "@/api";
// export const loginApi = (params: object) => {
//   return mockRequest.post<Login.ResLogin>("/login", params);
// };
//
// export const getMenus = () => {
//   return mockRequest.get<Menu.MenuOptions[]>("/menus");
// };
import {permillowRequest} from "@/api";

export const getAllAccountApi = () => {
    return permillowRequest.get("/account/getAllAccount");
}
