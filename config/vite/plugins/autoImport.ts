import AutoImport from "unplugin-auto-import/vite"

export const AutoImportDeps = () => {
  return AutoImport({
    dts: "types/auto-imports.d.ts",
    imports: ["react", "react-router", "react-router-dom"],
    resolvers: []
  })
}
