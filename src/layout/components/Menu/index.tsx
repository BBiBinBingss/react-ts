import React, { createElement, useEffect, useMemo, useState } from "react"
import { Menu } from "antd"
import type { MenuProps } from "antd"
import { HomeOutlined, SettingOutlined } from "@ant-design/icons"
import { useLocation, useNavigate } from "react-router-dom"
import { rootRouter } from "/@/routes"
import type { RouteObject } from "/@/routes/type"
import "./index.less"

interface MenuComponentProps {
  collapsed: boolean
}

type MenuItem = NonNullable<MenuProps["items"]>[number]

const iconFactoryMap: Record<string, () => React.ReactNode> = {
  HomeOutlined: () => createElement(HomeOutlined)
}

const getRouteOrder = (route: RouteObject) => route.meta?.orderNo ?? Number.MAX_SAFE_INTEGER

const createMenuItem = (path: string, title: string, icon?: React.ReactNode, children?: MenuItem[]): MenuItem => ({
  key: path,
  label: title,
  icon,
  children
})

const buildMenuItem = (route: RouteObject): MenuItem | null => {
  const { path, meta, children } = route

  if (typeof path !== "string" || !path) return null
  if (!meta?.title || meta.hidden || meta.requiresAuth !== true) return null

  const routeIcon = meta.icon ? iconFactoryMap[meta.icon]?.() : undefined
  const parentIcon = routeIcon || createElement(SettingOutlined)

  if (Array.isArray(children) && children.length > 0) {
    const childItems = mapRoutesToMenuItems(children)

    if (childItems.length > 0) {
      return createMenuItem(path, meta.title, parentIcon, childItems)
    }
  }

  return createMenuItem(path, meta.title, routeIcon)
}

/** 递归将路由配置转换为菜单项 */
const mapRoutesToMenuItems = (routes: RouteObject[]): MenuItem[] => {
  if (!Array.isArray(routes) || routes.length === 0) return []

  const sortedRoutes = [...routes].sort((previousRoute, nextRoute) => getRouteOrder(previousRoute) - getRouteOrder(nextRoute))
  const menuItems: MenuItem[] = []

  for (const route of sortedRoutes) {
    const menuItem = buildMenuItem(route)
    if (menuItem) {
      menuItems.push(menuItem)
    }
  }

  return menuItems
}

const MenuComponent: React.FC<MenuComponentProps> = ({ collapsed }) => {
  const location = useLocation()
  const navigate = useNavigate()
  const menuItems = useMemo(() => mapRoutesToMenuItems(rootRouter), [])

  const selectedKey = useMemo(() => [location.pathname], [location.pathname])

  const defaultOpenKeys = useMemo(() => {
    const segments = location.pathname.split("/").filter(Boolean)
    if (segments.length <= 1) return []

    return segments.slice(0, -1).map((_, index) => `/${segments.slice(0, index + 1).join("/")}`)
  }, [location.pathname])

  const [openKeys, setOpenKeys] = useState<string[]>(defaultOpenKeys)

  useEffect(() => {
    setOpenKeys(defaultOpenKeys)
  }, [defaultOpenKeys])

  const handleClick = (e: { key: string }) => {
    navigate(e.key)
  }

  const handleOpenChange: MenuProps["onOpenChange"] = keys => {
    setOpenKeys(keys.map(key => String(key)))
  }

  return (
    <Menu
      className="side-menu"
      mode="inline"
      inlineCollapsed={collapsed}
      selectedKeys={selectedKey}
      openKeys={collapsed ? [] : openKeys}
      onOpenChange={handleOpenChange}
      items={menuItems}
      onClick={handleClick}
      style={{ height: "calc(100vh - 56px)", borderRight: 0 }}
    />
  )
}

export default MenuComponent
