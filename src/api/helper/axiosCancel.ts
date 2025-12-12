/*
 * @Author: bbibinbings
 * @Date: 2025-05-15 13:41:08
 * @LastEditors: bbibinbings
 * @LastEditTime: 2025-12-12 10:00:00
 * @FilePath: /react-ts/src/api/helper/axiosCancel.ts
 * @Description: Axios 请求取消管理
 */
import axios, { AxiosRequestConfig, Canceler } from "axios"
import { isFunction } from "/@/utils/is"
import qs from "qs"

// * 声明一个 Map 用于存储每个请求的标识和取消函数
let pendingMap = new Map<string, Canceler>()

// * 序列化请求参数
export const getPendingUrl = (config: AxiosRequestConfig) =>
  [config.method, config.url, qs.stringify(config.data), qs.stringify(config.params)].join("&")

export class AxiosCanceler {
  /**
   * @description: 添加请求到待取消列表
   * @param {AxiosRequestConfig} config - 请求配置
   */
  addPending(config: AxiosRequestConfig) {
    // * 在请求开始前，检查并取消之前的请求
    this.removePending(config)
    const url = getPendingUrl(config)
    config.cancelToken =
      config.cancelToken ||
      new axios.CancelToken(cancel => {
        if (!pendingMap.has(url)) {
          // 如果 pending 中不存在当前请求，则添加进去
          pendingMap.set(url, cancel)
        }
      })
  }

  /**
   * @description: 移除请求
   * @param {AxiosRequestConfig} config - 请求配置
   */
  removePending(config: AxiosRequestConfig) {
    const url = getPendingUrl(config)

    if (pendingMap.has(url)) {
      // 如果在 pending 中存在当前请求标识，取消当前请求并移除
      const cancel = pendingMap.get(url)
      cancel && cancel()
      pendingMap.delete(url)
    }
  }

  /**
   * @description: 清空所有待取消请求
   */
  removeAllPending() {
    pendingMap.forEach(cancel => {
      cancel && isFunction(cancel) && cancel()
    })
    pendingMap.clear()
  }

  /**
   * @description: 重置待取消请求列表
   */
  reset(): void {
    pendingMap = new Map<string, Canceler>()
  }
}
