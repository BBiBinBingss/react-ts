/*
 * @Author       : tangbo 852425209@qq.com
 * @Date         : 2023-03-21 16:59:48
 * @LastEditors  : tangbo 852425209@qq.com
 * @LastEditTime : 2023-04-13 16:02:14
 * @FilePath     : \react-ts\config\vite\proxy.ts
 * @Description  :
 */
import { ProxyOptions } from "vite"
import { API_BASE_URL, API_TARGET_URL } from "../../config/constant"

type ProxyTargetList = Record<string, ProxyOptions>

const init: ProxyTargetList = {
  [API_BASE_URL]: {
    target: API_TARGET_URL,
    changeOrigin: true,
    rewrite: path => path.replace(new RegExp(`^${API_BASE_URL}`), "")
  }
}

export default init
