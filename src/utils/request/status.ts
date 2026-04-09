/** HTTP 状态码对应文案 */
const statusMessageMap: Record<number, string> = {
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

/** 根据状态码获取提示文案 */
export function getStatusMessage(status: number): string {
  return statusMessageMap[status] || `请求失败(${status})`
}
