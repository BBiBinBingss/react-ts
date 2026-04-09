import axios, { type CreateAxiosDefaults } from "axios"

/**
 * 创建请求客户端实例
 */
export function createRequestClient(config?: CreateAxiosDefaults) {
  return axios.create({
    timeout: 60000,
    withCredentials: false,
    ...config
  })
}

export default createRequestClient
