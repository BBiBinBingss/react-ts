/*
 * @Author       : tangbo 852425209@qq.com
 * @Date         : 2023-03-21 15:48:44
 * @LastEditors  : tangbo 852425209@qq.com
 * @LastEditTime : 2023-04-13 11:20:13
 * @FilePath     : \react-ts\src\App.tsx
 * @Description  :
 */

import { HashRouter, useLocation } from "react-router-dom"
import AuthRouter from "/@/routes/authRouter"
import BasicLayout from "/@/layout/BasicLayout"
import Router from "/@/routes"
import { searchRoute } from "/@/utils"
import { rootRouter } from "/@/routes"

// 条件渲染组件：根据路径决定是否使用布局
const AppContent = () => {
  const location = useLocation();
  const route = searchRoute(location.pathname, rootRouter);
  
  // 白名单路由不使用BasicLayout
  if (route.meta && route.meta.requiresAuth === false) {
    return <Router />;
  }
  
  // 其他页面使用BasicLayout
  return (
    <BasicLayout>
      <Router />
    </BasicLayout>
  );
};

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
