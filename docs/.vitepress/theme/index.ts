import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import DefaultTheme from 'vitepress/theme'
import Components from '../../../packages/index'
import './style/index.css'
import './custom.css'

export default {
  ...DefaultTheme,
  // extends: Teek,
  enhanceApp: async ({ app, router, siteData }) => {
    app.use(ElementPlus)
    app.use(Components) // 全局注册组件库的组件
  }
}