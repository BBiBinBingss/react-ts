/*
 * @Author       : tangbo 852425209@qq.com
 * @Date         : 2023-03-21 17:56:32
 * @LastEditors: bbibinbings
 * @LastEditTime: 2025-05-15 17:26:07
 * @FilePath: /react-ts/config/vite/plugins/component.ts
 * @Description  :
 */
/**
 * @name  AutoRegistryComponents
 * @description 按需加载，自动引入组件
 */
import Components from "unplugin-react-components/vite"
import path from "path"

export const AutoRegistryComponents = () => {
  return Components({
    include: ["src/components/**/*.tsx"],
    dts: {
      rootPath: path.resolve(__dirname, "../../../types"),
      filename: "components"
    }
  })
}
