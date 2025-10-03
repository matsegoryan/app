import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { Product } from '../types'

export const useFavoritesStore = defineStore('favorites', () => {
  const favorites = ref<Product[]>([])

  const favoriteIds = computed(() => {
    return favorites.value.map(product => product.id)
  })

  const addToFavorites = (product: Product) => {
    if (!isFavorite(product.id)) {
      favorites.value.push(product)
    }
  }

  const removeFromFavorites = (productId: number) => {
    const index = favorites.value.findIndex(product => product.id === productId)
    if (index > -1) {
      favorites.value.splice(index, 1)
    }
  }

  const toggleFavorite = (product: Product) => {
    if (isFavorite(product.id)) {
      removeFromFavorites(product.id)
    } else {
      addToFavorites(product)
    }
  }

  const isFavorite = (productId: number) => {
    return favorites.value.some(product => product.id === productId)
  }

  const clearFavorites = () => {
    favorites.value = []
  }

  return {
    favorites,
    favoriteIds,
    addToFavorites,
    removeFromFavorites,
    toggleFavorite,
    isFavorite,
    clearFavorites
  }
})
