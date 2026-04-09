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
