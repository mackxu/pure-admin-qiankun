import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

export const baseUrl = '/subapp2'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'index',
      redirect: { name: 'home' },
    },
    {
      path: baseUrl,
      name: 'subapp2',
      redirect: { name: 'home' },
    },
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
