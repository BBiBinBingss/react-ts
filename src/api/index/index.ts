import { get, post } from "/@/utils/request"

/** GET 请求示例 */
export const getTest = (params?: any) => get<any>("/login/get", params)

/** POST 请求示例 */
export const postTest = (data?: any) => post<any>("/login/post", data)
