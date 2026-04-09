import React, { createElement, useState } from "react"
import { Avatar, Button, Layout, Space, Typography } from "antd"
import { MenuFoldOutlined, MenuUnfoldOutlined, UserOutlined } from "@ant-design/icons"
import { useLocation } from "react-router-dom"
import { rootRouter } from "/@/routes"
import { findRouteByPath } from "/@/utils/route"
import { setLocale, t, useAppLocale } from "/@/store"
import MenuComponent from "./components/menu"
import { COLLAPSED_SIDER_WIDTH, CONTENT_MARGIN, HEADER_HEIGHT, SIDER_WIDTH } from "./constants"
import "./BasicLayout.less"

const { Header, Sider, Content } = Layout

const BasicLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [collapsed, setCollapsed] = useState(false)
  const location = useLocation()
  const locale = useAppLocale()
  const currentRoute = findRouteByPath(location.pathname, rootRouter)
  const pageTitle = currentRoute.meta?.title || "工作台"
  const isZhCN = locale === "zh_CN"

  return (
    <Layout className="basic-layout">
      <Sider
        className="basic-layout__sider"
        width={SIDER_WIDTH}
        collapsedWidth={COLLAPSED_SIDER_WIDTH}
        collapsed={collapsed}
        trigger={null}
        theme="light"
      >
        <div className={`basic-layout__brand ${collapsed ? "basic-layout__brand--collapsed" : ""}`}>
          <span className="basic-layout__brand-logo">R</span>
          {!collapsed && <span className="basic-layout__brand-text">React Admin</span>}
        </div>
        <MenuComponent collapsed={collapsed} />
      </Sider>
      <Layout className="basic-layout__main">
        <Header className="basic-layout__header" style={{ height: HEADER_HEIGHT }}>
          <div className="basic-layout__header-left">
            <Button
              type="text"
              className="basic-layout__collapse-btn"
              icon={createElement(collapsed ? MenuUnfoldOutlined : MenuFoldOutlined)}
              onClick={() => setCollapsed(previous => !previous)}
            />
            <Typography.Title level={5} className="basic-layout__title">
              {pageTitle}
            </Typography.Title>
          </div>
          <Space size={12}>
            <Button onClick={() => setLocale(isZhCN ? "en_US" : "zh_CN")}>{t(locale, "common.toggleLanguage")}</Button>
            <Space size={8}>
              <Avatar size="small" icon={createElement(UserOutlined)} />
              {!collapsed && <span className="basic-layout__username">管理员</span>}
            </Space>
          </Space>
        </Header>
        <Content className="basic-layout__content" style={{ margin: CONTENT_MARGIN }}>
          {children}
        </Content>
      </Layout>
    </Layout>
  )
}

export default BasicLayout
