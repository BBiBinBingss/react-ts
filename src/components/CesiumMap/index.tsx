import "./index.less"
import { Viewer } from "cesium"
import { viewer } from "./utils/viewer"

const StartUp = () => {
  const csmViewerRef = useRef<null | Viewer>(null)
  const viewerContainerRef = useRef(null)

  useEffect(() => {
    if (viewerContainerRef.current && !csmViewerRef.current) {
      csmViewerRef.current = new Viewer("csm-viewer-container", { ...viewer })
      csmViewerRef.current._cesiumWidget._creditContainer.style.display = "none"
    }
  }, [viewerContainerRef])

  return <div className="cesiumContainer" id="csm-viewer-container" ref={viewerContainerRef}></div>
}

export default StartUp
