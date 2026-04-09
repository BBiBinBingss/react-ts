import type { FC } from "react"
import { useLocation } from "react-router-dom"
import BasicLayout from "/@/layout/BasicLayout"
import Router from "/@/routes"
import { rootRouter } from "/@/routes"
import { findRouteByPath } from "/@/utils/route"
import type { AppContentProps } from "./type"
import "./index.less"

/**
 * 根据路由元信息决定是否包裹主布局
 */
const AppContent: FC<AppContentProps> = () => {
  const location = useLocation()
  const route = findRouteByPath(location.pathname, rootRouter)

  const isMatchedRoute = Object.keys(route).length > 0
  const isNoLayoutPath = ["/", "/login", "/403", "/404", "/500"].includes(location.pathname)
  const shouldBypassLayout =
    !isMatchedRoute || isNoLayoutPath || route?.meta?.fullScreen === true || route?.meta?.requiresAuth === false

  if (shouldBypassLayout) {
    return (
      <div className="app-content app-content--plain">
        <Router />
      </div>
    )
  }

  return (
    <div className="app-content">
      <BasicLayout>
        <Router />
      </BasicLayout>
    </div>
  )
}

export default AppContent
