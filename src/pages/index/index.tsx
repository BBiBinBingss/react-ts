/*
 * @Author       : tangbo 852425209@qq.com
 * @Date         : 2023-04-13 10:31:58
 * @LastEditors: bbibinbings
 * @LastEditTime: 2025-12-12 10:45:31
 * @FilePath: /react-ts/src/pages/index/index.tsx
 * @Description  :
 */
import { Button } from "antd"
import { useNavigate } from "react-router-dom"
import "./index.less"

const index: React.FC = () => {
  const navigate = useNavigate()

  const getTo = () => {
    navigate("/login")
  }

  return (
    <div className="App">
      <Button type="primary" onClick={getTo}>
        跳转
      </Button>
    </div>
  )
}

export default index
