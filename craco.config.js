/*
 * @Author       : tangbo 852425209@qq.com
 * @Date         : 2023-04-13 18:29:25
 * @LastEditors  : tangbo 852425209@qq.com
 * @LastEditTime : 2023-04-13 18:29:38
 * @FilePath     : \react-ts\craco.config.js
 * @Description  : 
 */
module.exports = {
  plugins: [
    {
      plugin: require("craco-cesium")()
    }
  ]
}
