import type { AxiosResponse } from "axios"
import qs from "qs"
import { isObject } from "../is"
import { httpInstance } from "./instance"
import type { ApiResponse, RequestConfig } from "./type"

/** 通用请求方法，自动处理返回值并抛出错误 */
export const request = <T = unknown>(config: RequestConfig): Promise<T> => {
  return httpInstance
    .request<any, AxiosResponse<ApiResponse<T>>>(config)
    .then(response => response.data as T)
    .catch(error => Promise.reject(error))
}

/** GET 请求 */
export function get<T = unknown>(url: string, params?: Record<string, unknown>): Promise<T> {
  const config: RequestConfig = { url, method: "GET" }

  if (isObject(params)) {
    config.params = params
    config.paramsSerializer = currentParams => qs.stringify(currentParams, { indices: false })
  }

  return request(config)
}

/** POST 请求 */
export function post<T = unknown>(url: string, data?: Record<string, unknown>): Promise<T> {
  const config: RequestConfig = { url, method: "POST" }

  if (isObject(data)) {
    config.data = qs.stringify(data)
    config.headers = {
      "Content-Type": "application/x-www-form-urlencoded"
    }
  }

  return request(config)
}

/** PUT 请求 */
export function put<T = unknown>(url: string, data?: Record<string, unknown>): Promise<T> {
  const config: RequestConfig = { url, method: "PUT" }

  if (isObject(data)) {
    config.data = JSON.stringify(data)
    config.headers = {
      "Content-Type": "application/json"
    }
  }

  return request(config)
}

/** DELETE 请求 */
export function del<T = unknown>(url: string, params?: Record<string, unknown>): Promise<T> {
  const config: RequestConfig = { url, method: "DELETE" }

  if (isObject(params)) {
    config.params = params
  }

  return request(config)
}
