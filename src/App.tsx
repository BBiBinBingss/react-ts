/*
 * @Author       : tangbo 852425209@qq.com
 * @Date         : 2023-03-21 15:48:44
 * @LastEditors: bbibinbings
 * @LastEditTime: 2025-05-28 11:04:02
 * @FilePath: /react-ts/src/App.tsx
 * @Description  :
 */

import React, { useState } from "react"
import { HashRouter, useLocation } from "react-router-dom"
import AuthRouter from "/@/routes/authRouter"
import BasicLayout from "/@/layout/BasicLayout"
import Router from "/@/routes"
import { searchRoute } from "/@/utils"
import { rootRouter } from "/@/routes"
import { ConfigProvider } from "antd"
import { locales } from "/@/locales"

// 条件渲染组件：根据路径决定是否使用布局
const AppContent = () => {
  const location = useLocation()
  const route = searchRoute(location.pathname, rootRouter)

  // 白名单路由不使用BasicLayout
  if (route.meta && route.meta.requiresAuth === false) {
    return <Router />
  }

  // 其他页面使用BasicLayout
  return (
    <BasicLayout>
      <Router />
    </BasicLayout>
  )
}

const App = () => {
  // 默认中文简体
  const [locale, setLocale] = useState<"zh" | "en">("zh")

  return (
    <ConfigProvider locale={locales[locale]}>
      <HashRouter>
        <AuthRouter>
          <AppContent />
        </AuthRouter>
      </HashRouter>
    </ConfigProvider>
  )
}

export default App
