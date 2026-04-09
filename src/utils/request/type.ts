import { AxiosRequestConfig } from "axios"

/** 响应数据结构 */
export interface ApiResponse<T = any> {
  code: number
  message: string
  data: T
}

/** 请求配置扩展（在 AxiosRequestConfig 基础上强类型 params/data） */
export interface RequestConfig extends AxiosRequestConfig {
  params?: Record<string, any>
  data?: Record<string, any> | string
}
