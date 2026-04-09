export { httpInstance } from "./instance"
export { request, get, post, put, del } from "./methods"
export type { ApiResponse, RequestConfig } from "./type"
export { AxiosCanceler, getPendingRequestKey } from "./cancel"

export { request as default } from "./methods"
