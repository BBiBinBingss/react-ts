import vitePluginImp from "vite-plugin-imp"

export const vitePluginImpDos = () => {
  return vitePluginImp({
    libList: [
      {
        libName: "antd",
        style(name) {
          return `antd/es/${name}/style/index.less`
        }
      }
    ]
  })
}
