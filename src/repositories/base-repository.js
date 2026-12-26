import axios from "axios"
import pinia from '@/store'
import { useAuthStore } from '@/store/auth'

const baseDomain = "http://localhost:8181"
const baseURL = `${baseDomain}/crawler-api`

const defaultOptions = {
  baseURL: baseURL,
  headers: {
    'Content-Type': 'application/json'
  }
}

const instance = axios.create(defaultOptions)

instance.interceptors.request.use(function (config) {
  const authStore = useAuthStore(pinia)
  if (authStore.token) {
    config.headers.Authorization = 'Bearer ' + authStore.token
  }
  return config
})

export default instance
