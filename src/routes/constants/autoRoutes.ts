import generatedRoutes from "~react-pages"
import type { RouteObject } from "../type"
import { routeMetaMap } from "./keyRoutes"

function decorateRoutes(routes: RouteObject[]): RouteObject[] {
  return routes.map(route => {
    const currentPath = route.path || ""
    const injectedMeta = routeMetaMap[currentPath]

    return {
      ...route,
      meta: injectedMeta ? { ...route.meta, ...injectedMeta } : route.meta,
      children: route.children ? decorateRoutes(route.children) : undefined
    }
  })
}

export const autoRoutes: RouteObject[] = decorateRoutes(generatedRoutes as unknown as RouteObject[]).filter(route => {
  const currentPath = route.path || ""
  return !["/", "/index", "/login"].includes(currentPath)
})
