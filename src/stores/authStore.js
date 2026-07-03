import { defineStore } from 'pinia'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    token: localStorage.getItem('token') || null,
    userRole: localStorage.getItem('userRole') || null, // 'Sale', 'Admin', 'Client'
    user: null,
  }),
  getters: {
    isAuthenticated: (state) => !!state.token,
  },
  actions: {
    setAuth(token, userRole, user) {
      this.token = token
      this.userRole = userRole
      this.user = user
      localStorage.setItem('token', token)
      localStorage.setItem('userRole', userRole)
    },
    logout() {
      this.token = null
      this.userRole = null
      this.user = null
      localStorage.removeItem('token')
      localStorage.removeItem('userRole')
    }
  }
})
