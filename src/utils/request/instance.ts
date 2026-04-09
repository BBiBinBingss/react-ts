import { message } from "antd"
import type { AxiosError, AxiosInstance, AxiosResponse, InternalAxiosRequestConfig } from "axios"
import createRequestClient from "./client"
import { getStatusMessage } from "./status"

/** 创建并配置请求实例 */
export function createHttpInstance(): AxiosInstance {
  const httpInstance = createRequestClient({
    baseURL: import.meta.env.VITE_BASE_URL
  })

  httpInstance.interceptors.response.use(
    (response: AxiosResponse) => {
      if (response.status === 200) {
        return response
      }

      message.error(getStatusMessage(response.status))
      return Promise.reject(response)
    },
    (error: AxiosError) => {
      const { response } = error

      if (response) {
        message.error(getStatusMessage(response.status))
        return Promise.reject(response.data)
      }

      message.error("网络连接异常,请稍后再试!")
      return Promise.reject(error)
    }
  )

  httpInstance.interceptors.request.use(
    (config: InternalAxiosRequestConfig) => {
      const token = localStorage.getItem("token")
      if (token) {
        config.headers.set("Authorization", `Bearer ${token}`)
      }

      return config
    },
    error => Promise.reject(error)
  )

  return httpInstance
}

export const httpInstance = createHttpInstance()
