import { get, post } from "/@/utils/request"

enum URL {
  png = "/ne/png/"
}

const png = async (data: any) => get<any>({ url: `${URL.png}${data}` })


export { png }