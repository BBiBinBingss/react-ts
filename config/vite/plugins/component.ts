import path from "path"
import Components from "unplugin-react-components/vite"

/**
 * 自动注册 `src/components` 下的组件
 */
export const AutoRegistryComponents = () => {
  return Components({
    include: ["src/components/**/*.tsx"],
    dts: {
      rootPath: path.resolve(__dirname, "../../../types"),
      filename: "components"
    }
  })
}
