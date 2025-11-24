// 模拟后端动态生成路由
import component from 'element-plus/es/components/tree-select/src/tree-select-option.mjs';
import { defineFakeRoute } from 'vite-plugin-fake-server/client';

/**
 * roles：页面级别权限，这里模拟二种 "admin"、"common"
 * admin：管理员角色
 * common：普通角色
 */
const permissionRouter = {
  path: '/permission',
  meta: {
    title: '权限管理',
    icon: 'ep:lollipop',
    rank: 10
  },
  children: [
    {
      path: '/permission/page/index',
      name: 'PermissionPage',
      meta: {
        title: '页面权限',
        roles: ['admin', 'common']
      }
    },
    {
      path: '/permission/button',
      meta: {
        title: '按钮权限',
        roles: ['admin', 'common']
      },
      children: [
        {
          path: '/permission/button/router',
          component: 'permission/button/index',
          name: 'PermissionButtonRouter',
          meta: {
            title: '路由返回按钮权限',
            auths: [
              'permission:btn:add',
              'permission:btn:edit',
              'permission:btn:delete'
            ]
          }
        },
        {
          path: '/permission/button/login',
          component: 'permission/button/perms',
          name: 'PermissionButtonLogin',
          meta: {
            title: '登录接口返回按钮权限'
          }
        }
      ]
    }
  ]
};

const microApp2Router = {
  path: '/child-app2',
  name: 'app2',
  redirect: '/child-app2/home',
  meta: {
    title: 'app2',
    rank: 9
  },
  children: [
    {
      path: '/child-app2/home',
      name: 'app2-home',
      meta: {
        title: 'home2'
      }
    },
    {
      path: '/child-app2/about',
      name: 'app2-about',
      meta: {
        title: 'about2'
      }
    }
  ]
};

const microApp1Router = {
  path: '/child-app1',
  name: 'app1',
  redirect: '/child-app1/home',
  meta: {
    title: 'app1',
    rank: 8
  },
  children: [
    {
      path: '/child-app1/home',
      name: 'app1-home',
      meta: {
        title: 'home-1'
      }
    },
    {
      path: '/child-app1/about',
      name: 'app1-about',
      meta: {
        title: 'about-1'
      }
    }
  ]
};

export default defineFakeRoute([
  {
    url: '/get-async-routes',
    method: 'get',
    response: () => {
      return {
        success: true,
        data: [permissionRouter, microApp1Router, microApp2Router]
      };
    }
  }
]);
