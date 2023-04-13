import "./index.less"

const useIndex = () => {
  console.log("测试", import.meta.env)
}

const index = () => {
  const useGo = useIndex()

  return <div>测试路由</div>
}

export default index
