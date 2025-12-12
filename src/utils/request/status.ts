/*
 * @Author: bbibinbings
 * @Date: 2025-05-15 13:41:08
 * @LastEditors: bbibinbings
 * @LastEditTime: 2025-12-12 10:05:40
 * @FilePath: /react-ts/src/utils/request/status.ts
 * @Description: 
 */

/**
 * @description: HTTP状态码信息
 */
const statusMessage: Record<number, string> = {
  400: "请求错误",
  401: "未授权，请重新登录",
  403: "禁止访问",
  404: "请求地址不存在",
  405: "请求方法不被允许",
  500: "服务器内部错误",
  502: "网关错误",
  503: "服务不可用",
  504: "网关超时"
}

/**
 * @description: 根据状态码获取错误信息
 */
export function showMessage(status: number): string {
  return statusMessage[status] || `请求失败(${status})`
}
