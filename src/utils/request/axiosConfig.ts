/*
 * @Author: bbibinbings
 * @Date: 2025-12-12 10:05:48
 * @LastEditors: bbibinbings
 * @LastEditTime: 2025-12-12 10:05:55
 * @FilePath: /react-ts/src/utils/request/axiosConfig.ts
 * @Description: 
 */
import axios from "axios"

// 全局axios默认配置
axios.defaults.timeout = 60000 // 超时时间60秒
axios.defaults.withCredentials = false // 不携带cookie
axios.defaults.headers.post["Access-Control-Allow-Origin-Type"] = "*"

export default axios