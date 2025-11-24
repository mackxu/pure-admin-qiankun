import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import { qiankunWindow } from 'vite-plugin-qiankun/dist/helper'

export const baseUrl = qiankunWindow.__POWERED_BY_QIANKUN__
  ? import.meta.env.VITE_ROUTER_MICRO_PREFIX
  : import.meta.env.BASE_URL

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', redirect: { name: 'home' } },
    { path: baseUrl, redirect: { name: 'home' } },
    {
      path: baseUrl + '/home',
      name: 'home',
      component: HomeView,
    },
    {
      path: baseUrl + '/about',
      name: 'about',
      // route level code-splitting
      // this generates a separate chunk (About.[hash].js) for this route
      // which is lazy-loaded when the route is visited.
      component: () => import('../views/AboutView.vue'),
    },
  ],
})

export default router
