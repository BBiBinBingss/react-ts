import Pages from "vite-plugin-pages"

/**
 * 文件系统自动路由（React）
 */
export function ConfigPagesPlugin(): ReturnType<typeof Pages> {
  return Pages({
    dirs: [{ dir: "src/pages", baseRoute: "" }],
    extensions: ["tsx"],
    exclude: ["**/components/**", "**/*.test.tsx", "**/*.spec.tsx"],
    importMode: "async"
  })
}
