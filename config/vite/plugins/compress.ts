import viteCompression from "vite-plugin-compression"
import { COMPRESSION } from "../../constant"

/**
 * 启用 Gzip 压缩（仅生产构建）
 */
export const ConfigCompressPlugin = (isBuild: boolean, mode: string): ReturnType<typeof viteCompression> | undefined => {
  const shouldCompress = COMPRESSION && isBuild && mode === "production"

  if (!shouldCompress) {
    return undefined
  }

  return viteCompression({
    ext: ".gz",
    verbose: true,
    deleteOriginFile: false
  })
}
