import { defineStore } from 'pinia'
import { repositoryFactory } from '@/repositories/repository-factory'

const novelRepository = repositoryFactory.get('novel')

export const useNovelDetailStore = defineStore('novelDetail', {
  state: () => ({
    status: '',
    novelSummary: null
  }),
  getters: {
    getNovelSummary: state => state.novelSummary
  },
  actions: {
    async fetchNovel(novelId) {
      this.status = 'loading'
      try {
        const resp = await novelRepository.getOne(novelId)
        this.status = 'success'
        this.novelSummary = resp.data.novel
        return resp
      } catch (err) {
        this.status = 'error'
        throw err
      }
    }
  },
  persist: true
})
