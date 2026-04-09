import React from "react"
import ReactDOM from "react-dom/client"
import { ConfigProvider } from "antd"
import { antdLocaleMap, useAppLocale } from "/@/store"
import App from "./App"

/**
 * 主应用组件
 * @description 读取 Zustand 中的语言配置，向 Ant Design 传递对应的国际化配置
 */
function MainApp() {
  const locale = useAppLocale()

  return (
    <ConfigProvider locale={antdLocaleMap[locale]}>
      <App />
    </ConfigProvider>
  )
}

// 挂载应用到 DOM
ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <React.StrictMode>
    <MainApp />
  </React.StrictMode>
)
