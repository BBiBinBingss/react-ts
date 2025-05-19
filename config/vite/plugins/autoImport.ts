/*
 * @Author: bbibinbings
 * @Date: 2025-05-15 13:41:08
 * @LastEditors: bbibinbings
 * @LastEditTime: 2025-05-19 15:30:14
 * @FilePath: /react-ts/config/vite/plugins/autoImport.ts
 * @Description:
 */
import AutoImport from "unplugin-auto-import/vite"
import AntdResolver from "unplugin-auto-import-antd"

export const AutoImportDeps = () => {
  return AutoImport({
    dts: "types/auto-imports.d.ts",
    imports: ["react", "react-router-dom"], // 移除 "react-router"
    include: [
      /\.[tj]sx?$/, // .ts, .tsx, .js, .jsx
      /\.[tj]md?$/ // .md
    ],
    resolvers: [AntdResolver()]
  })
}
