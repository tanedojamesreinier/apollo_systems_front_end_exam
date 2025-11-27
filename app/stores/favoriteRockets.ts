import { defineStore } from 'pinia'

export const favoriteRockets = defineStore('favoriteRockets', {
  state: () => ({
    favorites: [] as string[]
  }),

  actions: {
    addFavorite(rocketId: string) {
      if (!this.favorites.includes(rocketId)) {
        this.favorites.push(rocketId)
      }
    },

    removeFavorite(rocketId: string) {
      this.favorites = this.favorites.filter(id => id !== rocketId)
    },

    clearFavorites() {
      this.favorites = []
    }
  },

  getters: {
    isFavorite: (state) => {
      return (rocketId: string) => state.favorites.includes(rocketId)
    }
  }
})
