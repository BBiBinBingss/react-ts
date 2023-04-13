/*
 * @Author       : tangbo 852425209@qq.com
 * @Date         : 2023-03-21 17:28:00
 * @LastEditors  : tangbo 852425209@qq.com
 * @LastEditTime : 2023-04-12 14:24:14
 * @FilePath     : \react-ts\config\vite\plugins\index.ts
 * @Description  :
 */
import type { Plugin } from "vite"
// import react from "@vitejs/plugin-react"
import refreshReactPlugin from "@vitejs/plugin-react-refresh"
import { ConfigCompressPlugin } from "./compress"
import { ConfigRestartPlugin } from "./restart"
import { ConfigProgressPlugin } from "./progress"
import { createTitlePlugin } from "./plugintitle"
import { AutoRegistryComponents } from "./component"
import { AutoImportDeps } from "./autoImport"
import { vitePluginImpDos } from "./vitePluginImp"
import cesium from "vite-plugin-cesium"

export function createVitePlugins(isBuild: boolean, mode: string) {
  const vitePlugins: (Plugin | Plugin[])[] = [
    // react 支持
    refreshReactPlugin(),
    // 自动按需引入组件
    AutoRegistryComponents(),
    AutoImportDeps(),
    // 开启.gz压缩  rollup-plugin-gzip
    ConfigCompressPlugin(),
    // 监听配置文件改动重启
    ConfigRestartPlugin(),
    // 构建时显示进度条
    ConfigProgressPlugin(),
    // 页面title
    createTitlePlugin(mode),
    // antd 按需加载
    vitePluginImpDos(),
    // cesium
    cesium()
  ]

  return vitePlugins
}
