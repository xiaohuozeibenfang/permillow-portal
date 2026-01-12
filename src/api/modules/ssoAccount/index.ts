import {permillowRequest} from "@/api";

export const getAllAccountApi = () => {
    return permillowRequest.get("/account/getAllAccount");
}
