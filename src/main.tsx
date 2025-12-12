/*
 * @Author       : tangbo 852425209@qq.com
 * @Date         : 2023-03-21 15:48:44
 * @LastEditors: bbibinbings
 * @LastEditTime: 2025-12-12
 * @FilePath: /react-ts/src/main.tsx
 * @Description  : 应用入口文件，配置全局 Provider 和国际化
 */
import React from "react"
import ReactDOM from "react-dom/client"
import { Provider } from "react-redux"
import store, { persistor } from "/@/store"
import { PersistGate } from "redux-persist/lib/integration/react"
import { ConfigProvider } from "antd"
import zhCN from "antd/locale/zh_CN"
import enUS from "antd/locale/en_US"
import { useAppSelector } from "/@/store"
import App from "./App"

// 国际化配置映射表
const localeMap = {
  zh_CN: zhCN,
  en_US: enUS
}

/**
 * 主应用组件
 * @description 读取 Redux 中的语言配置，向 Ant Design 传递对应的国际化配置
 */
function MainApp() {
  const locale = useAppSelector(state => state.app.locale)

  return (
    <ConfigProvider locale={localeMap[locale]}>
      <App />
    </ConfigProvider>
  )
}

// 挂载应用到 DOM
ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <Provider store={store}>
    <PersistGate loading={null} persistor={persistor}>
      <React.StrictMode>
        <MainApp />
      </React.StrictMode>
    </PersistGate>
  </Provider>
)
