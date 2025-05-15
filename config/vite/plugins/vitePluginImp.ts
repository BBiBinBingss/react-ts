import vitePluginImp from 'vite-plugin-imp'

export const vitePluginImpDos = () => {
  return vitePluginImp({
    libList: [
      {
        libName: 'antd',
        style: (name) => `antd/es/${name}/style/index.js`
      }
    ]
  })
}
