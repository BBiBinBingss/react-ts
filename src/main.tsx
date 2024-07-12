/*
 * @Author       : tangbo 852425209@qq.com
 * @Date         : 2023-03-21 15:48:44
 * @LastEditors  : tangbo 852425209@qq.com
 * @LastEditTime : 2023-04-12 16:09:58
 * @FilePath     : \react-ts\src\main.tsx
 * @Description  :
 */
import React from "react"
import ReactDOM from "react-dom/client"
import { Provider } from "react-redux"
import store, { persistor } from "/@/store"
import { PersistGate } from "redux-persist/lib/integration/react"
import { ConfigProvider } from "antd"
import zhCN from "antd/locale/zh_CN"
import App from "./App"

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <Provider store={store}>
    <PersistGate loading={null} persistor={persistor}>
      <React.StrictMode>
        <ConfigProvider locale={zhCN}>
          <App />
        </ConfigProvider>
      </React.StrictMode>
    </PersistGate>
  </Provider>
)
