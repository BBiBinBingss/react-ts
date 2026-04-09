import AutoImport from "unplugin-auto-import/vite"

/**
 * 自动导入常用依赖（React、React Router）
 */
export const AutoImportDeps = () => {
  return AutoImport({
    dts: "types/auto-imports.d.ts",
    imports: ["react", "react-router-dom"],
    include: [/\.[tj]sx?$/, /\.[tj]md?$/]
  })
}
