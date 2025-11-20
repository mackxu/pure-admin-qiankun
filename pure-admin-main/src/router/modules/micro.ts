// const MicroApp = () => import('@/views/MicroApp.vue');
const Layout = () => import('@/layout/index.vue');

export default {
  path: '/subapp2',
  name: 'app2',
  component: Layout,
  redirect: '/subapp2/home',
  meta: {
    title: 'app2',
    rank: 0
  },
  children: [
    {
      path: '/subapp2/home',
      name: 'app2-home',
      meta: {
        title: 'home2'
      }
    },
    {
      path: '/subapp2/about',
      name: 'app2-about',
      meta: {
        title: 'about2'
      }
    }
  ]
} satisfies RouteConfigsTable;
