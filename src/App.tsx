/*
 * @Author       : tangbo 852425209@qq.com
 * @Date         : 2023-03-21 15:48:44
 * @LastEditors  : tangbo 852425209@qq.com
 * @LastEditTime : 2023-04-12 15:19:04
 * @FilePath     : \react-ts\src\App.tsx
 * @Description  :
 */
import { Button } from "antd"

const geton = () => {
  console.log("测试")
}

const App = () => {
  return (
    <div className="App">
      <Button type="primary" onClick={geton}>
        Button
      </Button>
    </div>
  )
}

export default App
