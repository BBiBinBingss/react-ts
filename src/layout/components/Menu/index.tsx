/*
 * @Author: bbibinbings
 * @Date: 2025-12-12 14:35:15
 * @LastEditors: bbibinbings
 * @LastEditTime: 2025-12-12 14:46:27
 * @FilePath: /react-ts/src/layout/components/Menu/index.tsx
 * @Description:
 */
import React from "react"
import { Menu } from "antd"
import { useLocation, useNavigate } from "react-router-dom"
import { rootRouter } from "/@/routes" // 这里改为解构导入

// 递归将路由配置转换为 Menu items
const mapRoutesToMenuItems = (routes: any[]): any[] => {
  if (!Array.isArray(routes)) return []
  return routes
    .filter(route => !route.hideInMenu && route.path && route.meta?.title) // 只展示有path和title的
    .map(route => {
      if (route.children && Array.isArray(route.children) && route.children.length > 0) {
        return {
          key: route.path,
          label: route.meta?.title || route.name || route.path,
          children: mapRoutesToMenuItems(route.children)
        }
      }
      return {
        key: route.path,
        label: route.meta?.title || route.name || route.path
      }
    })
}

// 只取异步路由部分作为菜单（如需全部展示可用 rootRouter）
import { asyncRoutes } from "/@/routes/asyncRoutes"
const menuItems = mapRoutesToMenuItems(asyncRoutes)

const MenuComponent: React.FC = () => {
  const location = useLocation()
  const navigate = useNavigate()

  // 选中当前菜单
  const selectedKey = [location.pathname]

  // 菜单点击跳转
  const handleClick = (e: any) => {
    navigate(e.key)
  }

  return (
    <Menu
      mode="inline"
      selectedKeys={selectedKey}
      items={menuItems}
      onClick={handleClick}
      style={{ height: "100%", borderRight: 0 }}
    />
  )
}

export default MenuComponent
