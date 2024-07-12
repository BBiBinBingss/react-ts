/*
 * @Author       : tangbo 852425209@qq.com
 * @Date         : 2023-03-21 17:42:45
 * @LastEditors  : tangbo 852425209@qq.com
 * @LastEditTime : 2023-03-21 17:43:01
 * @FilePath     : \react-ts\config\vite\plugins\restart.ts
 * @Description  : 
 */
/**
 * @name ConfigRestartPlugin
 * @description 监听配置文件修改自动重启Vite
 */
import ViteRestart from "vite-plugin-restart"

export const ConfigRestartPlugin = () => {
  return ViteRestart({
    restart: ["*.config.[jt]s", "**/config/*.[jt]s"]
  })
}
