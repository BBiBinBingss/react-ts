/*
 * @Author       : tangbo 852425209@qq.com
 * @Date         : 2023-03-21 15:48:44
 * @LastEditors: bbibinbings
 * @LastEditTime: 2025-05-19 15:45:21
 * @FilePath: /react-ts/src/main.tsx
 * @Description  :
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

const localeMap = {
  zh_CN: zhCN,
  en_US: enUS
}

function MainApp() {
  const locale = useAppSelector(state => state.app.locale)

  return (
    <ConfigProvider locale={localeMap[locale]}>
      <App />
    </ConfigProvider>
  )
}

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <Provider store={store}>
    <PersistGate loading={null} persistor={persistor}>
      <React.StrictMode>
        <MainApp />
      </React.StrictMode>
    </PersistGate>
  </Provider>
)
