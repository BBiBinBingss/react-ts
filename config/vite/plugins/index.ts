import react from "@vitejs/plugin-react"
import { AutoImportDeps } from "./autoImport"
import { AutoRegistryComponents } from "./component"
import { ConfigCompressPlugin } from "./compress"
import { ConfigPagesPlugin } from "./pages"
import { createTitlePlugin } from "./plugintitle"
import { ConfigProgressPlugin } from "./progress"
import { ConfigRestartPlugin } from "./restart"
import { vitePluginImpDos } from "./vitePluginImp"

/**
 * 创建 Vite 插件列表
 * @param isBuild 是否为构建命令
 * @param mode 当前环境模式（development / production 等）
 */
export function createVitePlugins(isBuild: boolean, mode: string) {
  const vitePlugins = [
    react(),
    ConfigPagesPlugin(),
    AutoRegistryComponents(),
    AutoImportDeps(),
    isBuild && ConfigCompressPlugin(isBuild, mode),
    !isBuild && ConfigRestartPlugin(),
    isBuild && ConfigProgressPlugin(),
    createTitlePlugin(mode),
    vitePluginImpDos()
  ]

  return vitePlugins.filter(Boolean) as any
}
