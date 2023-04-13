import "./index.less"
// import { Viewer } from "cesium"
import * as Cesium from "cesium"
import { viewer } from "./utils/viewer"

const tdtLayer = new Cesium.UrlTemplateImageryProvider({
  url: "https://webst02.is.autonavi.com/appmaptile?style=6&x={x}&y={y}&z={z}",
  minimumLevel: 3,
  maximumLevel: 18
})

const StartUp = () => {
  const csmViewerRef = useRef<null | Cesium.Viewer>(null)
  const viewerContainerRef = useRef(null)

  useEffect(() => {
    if (viewerContainerRef.current && !csmViewerRef.current) {
      csmViewerRef.current = new Cesium.Viewer("csm-viewer-container", { ...viewer })
      csmViewerRef.current._cesiumWidget._creditContainer.style.display = "none"
      console.log(csmViewerRef.current, "Cesium")
      // 加载高德矢量图
      csmViewerRef.current.imageryLayers.addImageryProvider(tdtLayer)
      //   csmViewerRef.current.imageryLayers.addImageryProvider(tdtEPLayer)
    }
  }, [viewerContainerRef])

  return <div className="cesiumContainer" id="csm-viewer-container" ref={viewerContainerRef}></div>
}

export default StartUp
