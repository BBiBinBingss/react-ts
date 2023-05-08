import "./index.less"
import { Button } from "antd"
import { useNavigate } from "react-router"
 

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
