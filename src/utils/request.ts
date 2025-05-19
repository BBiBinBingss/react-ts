/*
 * @Author: bbibinbings
 * @Date: 2025-05-19 16:20:00
 * @LastEditors: bbibinbings
 * @LastEditTime: 2025-05-19 16:20:00
 * @FilePath: /react-ts/src/utils/request.ts
 * @Description: axios请求工具，统一处理请求、响应、错误提示
 */
import axios, { AxiosInstance, AxiosRequestConfig, AxiosResponse } from "axios"
import { message } from "antd"
import { showMessage } from "./status"
import { IResponse } from "./type"
import qs from "qs"

// 全局axios默认配置
axios.defaults.timeout = 60000 // 超时时间60秒
axios.defaults.withCredentials = false // 不携带cookie
axios.defaults.headers.post["Access-Control-Allow-Origin-Type"] = "*"

const axiosInstance: AxiosInstance = axios.create({
  baseURL: import.meta.env.VITE_BASE_URL
  // 可根据需要配置transformRequest等
})

// 响应拦截器
axiosInstance.interceptors.response.use(
  (response: AxiosResponse) => {
    if (response.status === 200) {
      return response
    }
    message.error(showMessage(response.status))
    return Promise.reject(response)
  },
  (error: any) => {
    const { response } = error
    if (response) {
      message.error(showMessage(response.status))
      return Promise.reject(response.data)
    }
    message.error("网络连接异常,请稍后再试!")
    return Promise.reject(error)
  }
)

// 请求拦截器
axiosInstance.interceptors.request.use(
  (config: AxiosRequestConfig) => {
    // 可在此处统一添加token等
    // const token = getToken()
    // if (token) {
    //   config.headers.Authorization = `${TokenPrefix}${token}`
    // }
    return config
  },
  (error: any) => Promise.reject(error)
)

/**
 * 通用请求方法
 * @param config AxiosRequestConfig
 * @returns Promise<T>
 */
const request = <T = any>(config: AxiosRequestConfig): Promise<T> => {
  return axiosInstance
    .request<any, AxiosResponse<IResponse<T>>>(config)
    .then(res => {
      // 只返回后端数据部分
      return res.data as T
    })
    .catch(err => {
      // 错误已全局提示，这里直接抛出
      return Promise.reject(err)
    })
}

/**
 * GET请求
 * @param config AxiosRequestConfig
 */
export function get<T = any>(config: AxiosRequestConfig): Promise<T> {
  return request({ ...config, method: "GET" })
}

/**
 * POST请求
 * @param config AxiosRequestConfig
 */
export function post<T = any>(config: AxiosRequestConfig): Promise<T> {
  return request({ ...config, method: "POST" })
}

export default request
export type { AxiosInstance, AxiosResponse }
