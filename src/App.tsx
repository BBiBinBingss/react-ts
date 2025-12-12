/*
 * @Author       : tangbo 852425209@qq.com
 * @Date         : 2023-03-21 15:48:44
 * @LastEditors: bbibinbings
 * @LastEditTime: 2025-12-12
 * @FilePath: /react-ts/src/App.tsx
 * @Description  : 应用主组件，负责路由配置和条件布局渲染
 */

import React from "react"
import { HashRouter } from "react-router-dom"
import AuthRouter from "/@/routes/authRouter"
import AppContent from "/@/components/AppContent"

/**
 * 应用入口组件
 * @description 配置全局路由和权限认证
 */
const App = () => {
  return (
    <HashRouter>
      <AuthRouter>
        <AppContent />
      </AuthRouter>
    </HashRouter>
  )
}

export default App
