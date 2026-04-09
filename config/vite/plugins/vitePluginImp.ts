import vitePluginImp from "vite-plugin-imp"

/**
 * Ant Design 按需样式加载
 */
export const vitePluginImpDos = (): ReturnType<typeof vitePluginImp> => {
  return vitePluginImp({
    libList: [
      {
        libName: "antd",
        style: name => `antd/es/${name}/style/index.js`
      }
    ]
  })
}
