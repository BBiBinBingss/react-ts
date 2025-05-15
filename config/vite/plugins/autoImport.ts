/*
 * @Author: bbibinbings
 * @Date: 2025-05-15 13:41:08
 * @LastEditors: bbibinbings
 * @LastEditTime: 2025-05-15 17:39:47
 * @FilePath: /react-ts/config/vite/plugins/autoImport.ts
 * @Description:
 */
import AutoImport from "unplugin-auto-import/vite"
import { AntDesignResolver } from "./../../resolvers/antdResolver"

export const AutoImportDeps = () => {
  return AutoImport({
    dts: "types/auto-imports.d.ts",
    imports: ["react", "react-router", "react-router-dom"],
    include: [
      /\.[tj]sx?$/ // .ts, .tsx, .js, .jsx
    ],
    resolvers: [
      AntDesignResolver({
        resolveIcons: true
      })
    ]
  })
}
