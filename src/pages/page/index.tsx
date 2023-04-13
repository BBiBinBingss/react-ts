import "./index.less"
import * as Cesium from "cesium"
import CesiumMap from "/@/components/CesiumMap"

// const useIndex = () => {
//   console.log("测试", import.meta.env)
// }

const index: React.FC = () => {
  //   const useGo = useIndex()
  return (
    <div className="App">
      <CesiumMap />
    </div>
  )
}

export default index
