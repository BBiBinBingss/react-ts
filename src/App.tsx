/*
 * @Author       : tangbo 852425209@qq.com
 * @Date         : 2023-03-21 15:48:44
 * @LastEditors  : tangbo 852425209@qq.com
 * @LastEditTime : 2023-04-13 11:20:13
 * @FilePath     : \react-ts\src\App.tsx
 * @Description  :
 */

import { HashRouter } from "react-router-dom"
import AuthRouter from "/@/routes/authRouter"
import BasicLayout from "/@/layout/BasicLayout"
import Router from "/@/routes"

const App = () => {
  return (
    <HashRouter>
      <AuthRouter>
        <BasicLayout>
          <Router />
        </BasicLayout>
      </AuthRouter>
    </HashRouter>
  )
}

export default App
