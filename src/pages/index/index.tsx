/*
 * @Author       : tangbo 852425209@qq.com
 * @Date         : 2023-04-13 10:31:58
 * @LastEditors  : tangbo 852425209@qq.com
 * @LastEditTime : 2023-06-07 10:34:41
 * @FilePath     : \react-ts\src\pages\index\index.tsx
 * @Description  :
 */
import "./index.less"
import { Button } from "antd"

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
