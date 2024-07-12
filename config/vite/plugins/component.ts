/*
 * @Author       : tangbo 852425209@qq.com
 * @Date         : 2023-03-21 17:56:32
 * @LastEditors  : tangbo 852425209@qq.com
 * @LastEditTime : 2023-05-08 14:16:37
 * @FilePath     : \react-ts\config\vite\plugins\component.ts
 * @Description  :
 */
/**
 * @name  AutoRegistryComponents
 * @description 按需加载，自动引入组件
 */
import Components from "unplugin-vue-components/vite"
// import { AntDesignVueResolver } from "unplugin-vue-components/resolvers"

export const AutoRegistryComponents = () => {
  return Components({
    dirs: ["src/components"],
    extensions: ["tsx", "md"],
    deep: true,
    dts: "types/components.d.ts",
    directoryAsNamespace: false,
    globalNamespaces: [],
    directives: true,
    include: [/\.tsx$/, /\.tsx\?tsx/, /\.md$/],
    exclude: [/[\\/]node_modules[\\/]/, /[\\/]\.git[\\/]/, /[\\/]\.nuxt[\\/]/],
    resolvers: []
  })
}
