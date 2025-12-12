/*
 * @Author: bbibinbings
 * @Date: 2025-05-15 13:41:08
 * @LastEditors: bbibinbings
 * @LastEditTime: 2025-12-12 09:47:45
 * @FilePath: /react-ts/vite.config.ts
 * @Description: 
 */
import { UserConfig, ConfigEnv } from "vite"
import { resolve } from "path"
import proxy from "./config/vite/proxy"
import { createVitePlugins } from "./config/vite/plugins"
import { VITE_DROP_CONSOLE, VITE_PORT } from "./config/constant"

function pathResolve(dir: string) {
  return resolve(process.cwd(), ".", dir)
}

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
      minify: "terser",
      terserOptions: {
        compress: {
          keep_infinity: true,
          drop_console: VITE_DROP_CONSOLE
        },
        format: {
          comments: false
        }
      },
      rollupOptions: {
        output: {
          manualChunks: {
            vendor: ["react", "react-dom"],
            // 根据需要添加其他包
          }
        }
      },
      brotliSize: false,
      reportCompressedSize: false,
      chunkSizeWarningLimit: 2000,
      sourcemap: mode === "debug" // 仅在调试模式生成 sourcemap
    }
  }
}