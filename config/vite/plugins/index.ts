/*
 * @Author       : tangbo 852425209@qq.com
 * @Date         : 2023-03-21 17:28:00
 * @LastEditors: bbibinbings
 * @LastEditTime: 2025-05-15 17:32:34
 * @FilePath: /react-ts/config/vite/plugins/index.ts
 * @Description  :
 */
import type { Plugin } from "vite"
import react from "@vitejs/plugin-react"
// import refreshReactPlugin from "@vitejs/plugin-react-refresh"
import { ConfigCompressPlugin } from "./compress"
import { ConfigRestartPlugin } from "./restart"
import { ConfigProgressPlugin } from "./progress"
import { createTitlePlugin } from "./plugintitle"
import { AutoRegistryComponents } from "./component"
import { AutoImportDeps } from "./autoImport"
import { vitePluginImpDos } from "./vitePluginImp"

export function createVitePlugins(isBuild: boolean, mode: string) {
  const vitePlugins: (Plugin | Plugin[])[] = [
    // react 热更新支持
    react(),

    // 自动按需引入组件（基于components目录）
    AutoRegistryComponents(),

    // 自动导入API（基于项目依赖）
    AutoImportDeps(),

    // Gzip压缩配置（生产环境生效）
    ConfigCompressPlugin(),

    // 配置文件修改自动重启（开发环境）
    ConfigRestartPlugin(),

    // 构建进度条显示
    ConfigProgressPlugin(),

    // 动态页面标题配置（根据环境变量）
    createTitlePlugin(mode),

    // antd组件库按需加载（vite-plugin-imp实现）
    vitePluginImpDos()
  ]

  return vitePlugins
}
