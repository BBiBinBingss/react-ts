import axios, { type AxiosRequestConfig, type Canceler } from "axios"
import qs from "qs"
import { isFunction } from "/@/utils/is"

let pendingRequestMap = new Map<string, Canceler>()

/** 生成待取消请求的唯一标识 */
export const getPendingRequestKey = (config: AxiosRequestConfig) => {
  return [config.method, config.url, qs.stringify(config.data), qs.stringify(config.params)].join("&")
}

/** Axios 请求取消管理 */
export class AxiosCanceler {
  /** 添加请求到待取消列表 */
  addPending(config: AxiosRequestConfig) {
    this.removePending(config)
    const requestKey = getPendingRequestKey(config)

    config.cancelToken =
      config.cancelToken ||
      new axios.CancelToken(cancel => {
        if (!pendingRequestMap.has(requestKey)) {
          pendingRequestMap.set(requestKey, cancel)
        }
      })
  }

  /** 移除请求 */
  removePending(config: AxiosRequestConfig) {
    const requestKey = getPendingRequestKey(config)

    if (pendingRequestMap.has(requestKey)) {
      const cancel = pendingRequestMap.get(requestKey)
      if (cancel) {
        cancel()
      }
      pendingRequestMap.delete(requestKey)
    }
  }

  /** 清空所有待取消请求 */
  removeAllPending() {
    pendingRequestMap.forEach(cancel => {
      if (cancel && isFunction(cancel)) {
        cancel()
      }
    })
    pendingRequestMap.clear()
  }

  /** 重置待取消请求列表 */
  reset() {
    pendingRequestMap = new Map<string, Canceler>()
  }
}
