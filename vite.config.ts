import { ConfigEnv, UserConfig } from "vite"
import { resolve } from "path"
import proxy from "./config/vite/proxy"
import { createVitePlugins } from "./config/vite/plugins"
import { VITE_PORT } from "./config/constant"

const pathResolve = (dir: string) => resolve(process.cwd(), ".", dir)

/**
 * Vite 主配置
 */
export default ({ command, mode }: ConfigEnv): UserConfig => {
  const isBuild = command === "build"

  return {
    resolve: {
      alias: {
        "/@": pathResolve("src"),
        "/#": pathResolve("types"),
        "/cesium": pathResolve("node_modules/cesium/Source")
      }
    },
    plugins: createVitePlugins(isBuild, mode),
    base: "./",
    css: {
      preprocessorOptions: {
        less: {
          javascriptEnabled: true,
          additionalData: `@import "${pathResolve("src/assets/styles/base.less")}";`
        }
      }
    },
    server: {
      hmr: { overlay: false },
      port: VITE_PORT,
      open: false,
      cors: false,
      host: "0.0.0.0",
      proxy
    },
    build: {
      target: "es2015",
      minify: "esbuild",
      rollupOptions: {
        output: {
          manualChunks: {
            vendor: ["react", "react-dom"]
          }
        }
      },
      sourcemap: mode === "debug"
    }
  }
}
