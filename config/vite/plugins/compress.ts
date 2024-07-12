/*
 * @Author       : tangbo 852425209@qq.com
 * @Date         : 2023-03-21 17:41:20
 * @LastEditors  : tangbo 852425209@qq.com
 * @LastEditTime : 2023-03-21 17:41:52
 * @FilePath     : \react-ts\config\vite\plugins\compress.ts
 * @Description  :
 */
/**
 * @name ConfigCompressPlugin
 * @description 开启.gz压缩
 */
import viteCompression from "vite-plugin-compression"
import { COMPRESSION } from "../../constant"

export const ConfigCompressPlugin = () => {
  if (COMPRESSION) {
    return viteCompression({
      ext: ".gz",
      verbose: true,
      deleteOriginFile: false
    })
  }
  return []
}
