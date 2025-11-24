const { VITE_HIDE_HOME } = import.meta.env;
const Layout = () => import('@/layout/index.vue');

export default {
  path: '/',
  name: 'Home',
  component: Layout,
  redirect: '/welcome',
  meta: {
    icon: 'ep/home-filled',
    title: '首页',
    rank: 0
  },
  children: [
    {
      path: '/welcome',
      name: 'Welcome',
      component: () => import('@/views/welcome/index.vue'),
      meta: {
        title: '首页',
        showLink: VITE_HIDE_HOME === 'true' ? false : true
      }
    },
    {
      path: '/child-app1/:pathMatch(.*)*',
      component: () => import('@/views/EmptyPage.vue'),
      meta: {
        title: 'subap1',
        showLink: false
      }
    },
    {
      path: '/child-app2/:pathMatch(.*)*',
      component: () => import('@/views/EmptyPage.vue'),
      meta: {
        title: 'subapp2',
        showLink: false
      }
    }
  ]
} satisfies RouteConfigsTable;
