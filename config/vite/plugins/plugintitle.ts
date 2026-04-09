import { loadEnv } from "vite"
import { createHtmlPlugin } from "vite-plugin-html"

/**
 * 读取指定环境变量（用于注入 `index.html`）
 */
const getViteEnv = (mode: string, target: string) => {
  return loadEnv(mode, process.cwd())[target]
}

/**
 * 动态注入页面标题
 */
export const createTitlePlugin = (mode: string): ReturnType<typeof createHtmlPlugin> => {
  return createHtmlPlugin({
    inject: {
      data: {
        title: getViteEnv(mode, "VITE_APP_TITLE")
      }
    }
  })
}
