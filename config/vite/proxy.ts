/*
 * @Author       : tangbo 852425209@qq.com
 * @Date         : 2023-03-21 16:59:48
 * @LastEditors  : tangbo 852425209@qq.com
 * @LastEditTime : 2023-03-21 17:01:04
 * @FilePath     : \react-ts\config\vite\proxy.ts
 * @Description  :
 */
import { ProxyOptions } from "vite"
type ProxyTargetList = Record<string, ProxyOptions>

const init: ProxyTargetList = {
  //   target: MOCK_API_TARGET_URL,
  //   changeOrigin: true,
  //   rewrite: path => path.replace(new RegExp(`^${MOCK_API_BASE_URL}`), "/api")
}

export default init
