/// <reference types="vite/client" />
/// <reference types="vite-plugin-pages/client-react" />

declare module "virtual:*" {
  const result: any
  export default result
}

declare module "~react-pages" {
  const routes: any[]
  export default routes
}
