import './assets/main.css'

import { createApp, type App as VueApp } from 'vue'
import App from './App.vue'
import router from './router'
import renderWithQiankun, { qiankunWindow, type QiankunProps } from 'vite-plugin-qiankun/dist/helper'

let appInstance: VueApp<Element> | null;

const appMount = (props: QiankunProps = {}) => {
  appInstance = createApp(App);

  appInstance.use(router)
  const { container } = props
  appInstance.mount(container?.querySelector('#app') ?? '#app');
}

renderWithQiankun({
  bootstrap() {
    console.log('[app1] bootstrap')
  },
  mount(props) {
    console.log('[app1] mount', props)
    // window.microAppProps = props
    appMount(props)
  },
  update(props: QiankunProps) {
    console.log('[app1] update', props)
  },
  unmount(props: QiankunProps) {
    console.log('[app1]子应用 unmount', props)
    if (appInstance) {
      appInstance.unmount()
      if (appInstance._container) {
        appInstance._container.innerHTML = '' // 清理容器
      }
      appInstance = null
    }
  },
})

if (!qiankunWindow.__POWERED_BY_QIANKUN__) {
  appMount();
}
