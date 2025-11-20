/// <reference types="vite/client" />

import type { QiankunProps } from 'vite-plugin-qiankun/dist/helper'

declare global {
  interface Window {
    microAppProps?: QiankunProps
  }
}
