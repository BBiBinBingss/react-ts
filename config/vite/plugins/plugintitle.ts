/*
 * @Author       : tangbo 852425209@qq.com
 * @Date         : 2023-03-21 17:48:44
 * @LastEditors  : tangbo 852425209@qq.com
 * @LastEditTime : 2023-03-21 17:50:27
 * @FilePath     : \react-ts\config\vite\plugins\plugintitle.ts
 * @Description  :
 */
/**
 * @name createTitlePlugin
 * @description 获取页面title
 */

import { loadEnv } from "vite"
import { createHtmlPlugin } from "vite-plugin-html"

//这个配置 为了在html中使用 环境变量
const getViteEnv = (mode: string, target: string) => {
  return loadEnv(mode, process.cwd())[target]
}

export const createTitlePlugin = (mode: string) => {
  return createHtmlPlugin({
    inject: {
      data: {
        title: getViteEnv(mode, "VITE_APP_TITLE")
      }
    }
  })
}
