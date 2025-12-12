/*
 * @Author: bbibinbings
 * @Date: 2025-05-15 13:41:08
 * @LastEditors: bbibinbings
 * @LastEditTime: 2025-12-12 10:12:10
 * @FilePath: /react-ts/src/api/index/index.ts
 * @Description: 
 */
import { get, post } from "/@/utils/request"

// GET 请求
export const getTest = (params?: any) => 
  get<any>("/login/get", params)

// POST 请求
export const postTest = (data?: any) => 
  post<any>("/login/post", data)