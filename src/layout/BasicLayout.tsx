/*
 * @Author: bbibinbings
 * @Date: 2025-05-19 15:37:22
 * @LastEditors: bbibinbings
 * @LastEditTime: 2025-12-12 15:52:08
 * @FilePath: /react-ts/src/layout/BasicLayout.tsx
 * @Description: 基础布局组件，包含侧边栏、头部和内容区，适用于全局页面布局
 */
import { Layout } from "antd"
// 解构出Layout的子组件
const { Header, Sider, Content } = Layout

// 菜单
import MenuComponent from "./components/Menu"
// 导入常量
import { SIDER_WIDTH, CONTENT_MARGIN } from "./constants"

/**
 * BasicLayout 组件
 * @param {React.ReactNode} children - 需要被布局包裹的页面内容
 * @returns {JSX.Element} 返回一个包含侧边栏、头部和内容区的布局
 */
const BasicLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <Layout style={{ minHeight: "100vh" }}>
      {/* 侧边栏 */}
      <Sider width={SIDER_WIDTH} theme="light" style={{ background: "#fff" }}>
        <MenuComponent />
      </Sider>
      {/* 主布局容器 */}
      <Layout style={{ display: "flex", flexDirection: "column" }}>
        {/* 头部导航 */}
        <Header style={{ background: "#fff", padding: 0 }}>头部-测试</Header>
        {/* 主内容区 */}
        <Content style={{ margin: CONTENT_MARGIN, overflow: "auto", flex: 1 }}>{children}</Content>
      </Layout>
    </Layout>
  )
}

export default BasicLayout
