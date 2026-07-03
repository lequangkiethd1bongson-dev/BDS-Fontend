import { createRouter, createWebHistory } from 'vue-router'
import { routes } from './routes'
import { useAuthStore } from '@/stores/authStore'

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to, from, next) => {
  const authStore = useAuthStore()
  const isAuthenticated = authStore.isAuthenticated
  const userRole = authStore.userRole

  if (to.meta.requiresAuth && !isAuthenticated) {
    return next('/auth/login')
  }

  if (to.meta.requiresAuth && to.meta.allowedRoles) {
    if (!to.meta.allowedRoles.includes(userRole)) {
      return next('/')
    }
  }

  if (to.path.startsWith('/auth') && isAuthenticated) {
    if (userRole === 'Sale' || userRole === 'Admin') {
      return next('/admin/dashboard')
    } else {
      return next('/')
    }
  }

  next()
})

export default router
