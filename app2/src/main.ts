import './assets/main.css'

import {
  renderWithQiankun,
  qiankunWindow,
  type QiankunProps,
} from 'vite-plugin-qiankun/dist/helper'
import { createApp, type App } from 'vue'
import { createPinia } from 'pinia'

import AppComp from './App.vue'
import router from './router'

let appInstance: App | null = null

const appMount = (props: QiankunProps = {}) => {
  const { container } = props
  appInstance = createApp(AppComp)
  appInstance.use(createPinia())
  appInstance.use(router)
  // 挂载到自己的 html 中（独立运行时）或者挂载到主应用提供的容器中
  appInstance.mount(container ? container.querySelector('#app') : '#app')
}

renderWithQiankun({
  bootstrap() {
    console.log('bootstrap')
  },
  mount(props) {
    console.log('[app2] mount', props)
    window.microAppProps = props
    props.onGlobalStateChange((state, prev) => {
      console.log('subpath app2', state, prev)
    })
    appMount(props)
  },
  update(props: QiankunProps) {
    console.log('update', props)
  },
  unmount(props: QiankunProps) {
    console.log('子应用 unmount', props)
    if (appInstance) {
      appInstance.unmount()
      appInstance._container.innerHTML = '' // 清理容器
      appInstance = null
    }
  },
})

if (!qiankunWindow.__POWERED_BY_QIANKUN__) {
  appMount()
}
