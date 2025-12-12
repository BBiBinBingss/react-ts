/*
 * @Author: bbibinbings
 * @Date: 2025-05-19 16:20:00
 * @LastEditors: bbibinbings
 * @LastEditTime: 2025-12-12 10:00:00
 * @Description: axios请求工具，统一处理请求、响应、错误提示
 */
import axios from "./axiosConfig"
import { AxiosInstance, AxiosRequestConfig, AxiosResponse } from "axios"
import { message } from "antd"
import { showMessage } from "./status"
import { IResponse, RequestConfig } from "./type"
import qs from "qs"
import { isObject } from "../is"

const axiosInstance: AxiosInstance = axios.create({
  baseURL: import.meta.env.VITE_BASE_URL
})

/**
 * @description: 响应拦截器
 */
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

/**
 * @description: 请求拦截器
 */
axiosInstance.interceptors.request.use(
  (config: AxiosRequestConfig) => {
    // 可在此处统一添加token等
    const token = localStorage.getItem("token")
    if (token) {
      config.headers = {
        ...config.headers,
        Authorization: `Bearer ${token}`
      }
    }
    return config
  },
  (error: any) => Promise.reject(error)
)

/**
 * @description: 通用请求方法
 */
const request = <T = any>(config: RequestConfig): Promise<T> => {
  return axiosInstance
    .request<any, AxiosResponse<IResponse<T>>>(config)
    .then(res => res.data as T)
    .catch(err => Promise.reject(err))
}

/**
 * @description: GET请求
 * @param url 请求地址
 * @param params 请求参数
 */
export function get<T = any>(url: string, params?: Record<string, any>): Promise<T> {
  const config: RequestConfig = { url, method: "GET" }
  if (isObject(params)) {
    config.params = params
    config.paramsSerializer = p => qs.stringify(p, { indices: false })
  }
  return request(config)
}

/**
 * @description: POST请求
 * @param url 请求地址
 * @param data 请求数据
 */
export function post<T = any>(url: string, data?: Record<string, any>): Promise<T> {
  const config: RequestConfig = { url, method: "POST" }
  if (isObject(data)) {
    config.data = qs.stringify(data)
    config.headers = {
      "Content-Type": "application/x-www-form-urlencoded"
    }
  }
  return request(config)
}

/**
 * @description: PUT请求
 * @param url 请求地址
 * @param data 请求数据
 */
export function put<T = any>(url: string, data?: Record<string, any>): Promise<T> {
  const config: RequestConfig = { url, method: "PUT" }
  if (isObject(data)) {
    config.data = JSON.stringify(data)
    config.headers = {
      "Content-Type": "application/json"
    }
  }
  return request(config)
}

/**
 * @description: DELETE请求
 * @param url 请求地址
 * @param params 请求参数
 */
export function del<T = any>(url: string, params?: Record<string, any>): Promise<T> {
  const config: RequestConfig = { url, method: "DELETE" }
  if (isObject(params)) {
    config.params = params
  }
  return request(config)
}

export default request
export type { AxiosInstance, AxiosResponse, IResponse, RequestConfig }