export const routes = [
  {
    path: '/',
    component: () => import('@/layouts/ClientLayout.vue'),
    children: [
      {
        path: '',
        name: 'Home',
        component: () => import('@/pages/client/Home.vue')
      }
    ]
  },

  {
    path: '/admin',
    component: () => import('@/layouts/AdminLayout.vue'),
    meta: {
      requiresAuth: true,
      allowedRoles: ['Sale', 'Admin']
    },
    children: []
  },

  {
    path: '/auth',
    component: () => import('@/layouts/AuthLayout.vue'),
    children: []
  }
]