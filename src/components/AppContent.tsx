/*
 * @Author       : tangbo 852425209@qq.com
 * @Date         : 2025-12-12
 * @LastEditors: bbibinbings
 * @FilePath: /react-ts/src/components/AppContent.tsx
 * @Description  : 条件渲染组件，根据路由元数据决定是否使用布局
 */

import React from "react"
import { useLocation } from "react-router-dom"
import BasicLayout from "/@/layout/BasicLayout"
import Router from "/@/routes"
import { findRouteByPath } from "/@/utils/routeHelper"
import { rootRouter } from "/@/routes"

/**
 * 条件渲染主内容组件
 * @description 根据路由的 meta.requiresAuth 字段决定是否包裹 BasicLayout
 */
const AppContent = () => {
  const location = useLocation()

  console.log(location, "----location-----")

  const route = findRouteByPath(location.pathname, rootRouter)

  console.log(route, "-----route-----")

  // 优先判断是否全屏（如 403/404/500）
  if (route.meta?.fullScreen) {
    return <Router />
  }

  // 其次判断是否需要布局
  const isAuthRequired = route.meta?.requiresAuth !== false
  if (!isAuthRequired) {
    return <Router />
  }

  // 需要布局的路由使用 BasicLayout 包裹
  return (
    <BasicLayout>
      <Router />
    </BasicLayout>
  )
}

export default AppContent
