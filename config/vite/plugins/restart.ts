import ViteRestart from "vite-plugin-restart"

/**
 * 开发环境监听配置文件变更并自动重启 Vite
 */
export const ConfigRestartPlugin = (): ReturnType<typeof ViteRestart> => {
  return ViteRestart({
    restart: ["*.config.[jt]s", "**/config/*.[jt]s"]
  })
}
