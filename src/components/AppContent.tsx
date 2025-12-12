import React from "react"
import { useLocation } from "react-router-dom"
import BasicLayout from "/@/layout/BasicLayout"
import Router from "/@/routes"
import { findRouteByPath } from "/@/utils/routeHelper"
import { rootRouter } from "/@/routes"

/**
 * 条件渲染主内容组件，根据路由的 meta.requiresAuth 字段决定是否包裹 BasicLayout
 */
const AppContent: React.FC = () => {
  const location = useLocation()
  const route = findRouteByPath(location.pathname, rootRouter)
  // 判断是否需要布局，默认需要
  const isAuthRequired = route?.meta?.requiresAuth !== false

  // 需要布局的路由使用 BasicLayout 包裹
  if (isAuthRequired) {
    return (
      <BasicLayout>
        <Router />
      </BasicLayout>
    )
  }
  return <Router />
}

export default AppContent
