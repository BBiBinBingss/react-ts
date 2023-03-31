import type { Plugin } from "vite"
import react from "@vitejs/plugin-react"
import { ConfigCompressPlugin } from "./compress"
import { ConfigRestartPlugin } from "./restart"
import { ConfigProgressPlugin } from "./progress"
import { createTitlePlugin } from "./plugintitle"
import { AutoRegistryComponents } from "./component"

export function createVitePlugins(isBuild: boolean, mode: string) {
  const vitePlugins: (Plugin | Plugin[])[] = [
    // react 支持
    react(),
    // 自动按需引入组件
    AutoRegistryComponents(),
    // 开启.gz压缩  rollup-plugin-gzip
    ConfigCompressPlugin(),
    // 监听配置文件改动重启
    ConfigRestartPlugin(),
    // 构建时显示进度条
    ConfigProgressPlugin(),
    // 页面title
    createTitlePlugin(mode)
  ]

  return vitePlugins
}
