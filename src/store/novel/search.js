import { defineStore } from 'pinia'
import { repositoryFactory } from '@/repositories/repository-factory'

const novelRepository = repositoryFactory.get('novel')

const searchParameter = {
  data: function () {
    return {
      param: ''
    }
  },
  init: function () {
    this.param = ''
    return this
  },
  add: function (key, val) {
    if (val != '') {
      if (this.param != '') {
        this.param = this.param + ','
      }
      this.param = this.param + key + ':' + val
    }
    return this
  },
  get: function () {
    return this.param
  }
}

function searchParameterBuilder(param) {
  const { title, writername, description } = param
  return searchParameter.init()
    .add('title', title)
    .add('writername', writername)
    .add('description', description)
    .get()
}

export const useNovelSearchStore = defineStore('novelSearch', {
  state: () => ({
    status: '',
    searchParameter: {
      title: '',
      writername: '',
      description: ''
    },
    novelSummaryList: [],
    aggregateByKeywords: {}
  }),
  getters: {
    getSearchParameter: state => state.searchParameter,
    getNovelSummaryList: state => state.novelSummaryList,
    getAggregateByKeywords: state => state.aggregateByKeywords
  },
  actions: {
    async search(param) {
      this.status = 'loading'
      this.searchParameter = param
      try {
        const resp = await novelRepository.get(searchParameterBuilder(param))
        this.status = 'success'
        this.novelSummaryList = resp.data.novels
        this.aggregateByKeywords = resp.data.aggregateByKeywords
        return resp
      } catch (err) {
        this.status = 'error'
        throw err
      }
    },
    async updateFavorite(novel) {
      const resp = await novelRepository.updateFavorite(novel)
      if (this.novelSummaryList) {
        const target = this.novelSummaryList.find(
          novelSummary => novelSummary.id === novel.novelId
        )
        if (target) {
          target.novelInfoSummary.favorite = novel.favorite
        }
      }
      return resp
    }
  },
  persist: true
})
