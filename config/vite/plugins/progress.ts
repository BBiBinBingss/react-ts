/*
 * @Author       : tangbo 852425209@qq.com
 * @Date         : 2023-03-21 17:44:04
 * @LastEditors  : tangbo 852425209@qq.com
 * @LastEditTime : 2023-03-21 17:44:26
 * @FilePath     : \react-ts\config\vite\plugins\progress.ts
 * @Description  :
 */
/**
 * @name ConfigProgressPlugin
 * @description 构建显示进度条
 */

import progress from "vite-plugin-progress"

export const ConfigProgressPlugin = () => {
  return progress()
}
