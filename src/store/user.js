import { defineStore } from 'pinia'
import { repositoryFactory } from '@/repositories/repository-factory'
import { useAuthStore } from '@/store/auth'

const userRepository = repositoryFactory.get('user')

export const useUserStore = defineStore('user', {
  state: () => ({
    status: '',
    profile: {}
  }),
  getters: {
    getProfile: state => state.profile,
    isProfileLoaded: state => !!state.profile.username
  },
  actions: {
    async fetchUser(username) {
      this.status = 'loading'
      try {
        const resp = await userRepository.getByUsername(username)
        this.status = 'success'
        this.profile = resp.data
      } catch {
        this.status = 'error'
        const authStore = useAuthStore()
        authStore.logout()
      }
    },
    async signup(user) {
      const resp = await userRepository.signup(user)
      const authStore = useAuthStore()
      authStore.login(user).catch(() => {})
      return resp
    },
    clearProfile() {
      this.profile = {}
    }
  },
  persist: true
})
