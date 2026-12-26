import { defineStore } from 'pinia'
import { repositoryFactory } from '@/repositories/repository-factory'
import { useUserStore } from '@/store/user'

const authRepository = repositoryFactory.get('auth')

export const useAuthStore = defineStore('auth', {
  state: () => ({
    token: '',
    status: '',
    hasLoadedOnce: false
  }),
  getters: {
    isAuthenticated: state => !!state.token,
    authStatus: state => state.status
  },
  actions: {
    async login(user) {
      this.status = 'loading'
      try {
        const resp = await authRepository.login(user)
        this.status = 'success'
        this.token = resp.data.token
        this.hasLoadedOnce = true
        const userStore = useUserStore()
        userStore.fetchUser(user.username)
        return resp
      } catch (err) {
        this.status = 'error'
        this.hasLoadedOnce = true
        throw err
      }
    },
    async logout() {
      this.token = ''
      const userStore = useUserStore()
      userStore.clearProfile()
    }
  },
  persist: true
})
