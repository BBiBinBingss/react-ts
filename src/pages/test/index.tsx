import { Button } from "antd"
import { useNavigate } from "react-router-dom"
import "./index.less"
import { png } from "/@/api/index"

const useGoTab = async () => {
  const navigate = useNavigate()
  const { data } = await png("2023-03-20")
  return data
  const goTab = async () => {
    // navigate("/page")
  }

  return goTab
}

const Test = () => {
  const goTab = useGoTab()
  console.log(goTab)
  return (
    <div className="layout">
      <Button type="primary">获取接口</Button>
    </div>
  )
}

export default Test
