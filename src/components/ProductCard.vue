<template>
  <div class="product-card">
    <div class="product-image-container">
      <img
        :src="imageUrl"
        :alt="product.name"
        class="product-image"
        @error="handleImageError"
      />
      <button
        @click="toggleFavorite"
        class="favorite-button"
        :class="{ active: isFavorite }"
      >
        <i class="fas fa-heart"></i>
      </button>
    </div>
    
    <div class="product-info">
      <h3 class="product-name">{{ product.name }}</h3>
      <p class="product-description" v-if="product.description">
        {{ truncatedDescription }}
      </p>
      <div class="product-price">${{ product.price.toFixed(2) }}</div>
      
      <div class="product-actions">
        <button
          @click="addToCart"
          class="add-to-cart-btn"
          :disabled="isInCart"
        >
          <i class="fas fa-shopping-cart"></i>
          {{ isInCart ? 'In Cart' : 'Add to Cart' }}
        </button>
        
        <router-link
          :to="{ name: 'Product', params: { id: product.id } }"
          class="view-details-btn"
        >
          View Details
        </router-link>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useCartStore } from '../stores/cart'
import { useFavoritesStore } from '../stores/favorites'
import { apiService } from '../services/api'
import type { Product } from '../types'

interface Props {
  product: Product
}

const props = defineProps<Props>()

const cartStore = useCartStore()
const favoritesStore = useFavoritesStore()

const imageUrl = computed(() => {
  if (props.product.image) {
    return apiService.getImageUrl(props.product.image)
  }
  return 'https://via.placeholder.com/300x300?text=No+Image'
})

const isFavorite = computed(() => {
  return favoritesStore.isFavorite(props.product.id)
})

const isInCart = computed(() => {
  return cartStore.isInCart(props.product.id)
})

const truncatedDescription = computed(() => {
  if (!props.product.description) return ''
  return props.product.description.length > 100
    ? props.product.description.substring(0, 100) + '...'
    : props.product.description
})

const toggleFavorite = () => {
  favoritesStore.toggleFavorite(props.product)
}

const addToCart = () => {
  if (!isInCart.value) {
    cartStore.addToCart(props.product)
  }
}

const handleImageError = (event: Event) => {
  const target = event.target as HTMLImageElement
  target.src = 'https://via.placeholder.com/300x300?text=No+Image'
}
</script>

<style lang="scss" scoped>
.product-card {
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  transition: transform 0.2s, box-shadow 0.2s;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
  }
}

.product-image-container {
  position: relative;
  aspect-ratio: 1;
  overflow: hidden;
  
  .product-image {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.2s;
  }
  
  .favorite-button {
    position: absolute;
    top: 12px;
    right: 12px;
    width: 36px;
    height: 36px;
    border: none;
    border-radius: 50%;
    background: white;
    color: #ccc;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.2s;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    
    &:hover {
      transform: scale(1.1);
    }
    
    &.active {
      color: #ff3b30;
    }
  }
}

.product-info {
  padding: 16px;
}

.product-name {
  font-size: 16px;
  font-weight: 600;
  color: #333;
  margin: 0 0 8px 0;
  line-height: 1.3;
}

.product-description {
  font-size: 14px;
  color: #666;
  margin: 0 0 12px 0;
  line-height: 1.4;
}

.product-price {
  font-size: 18px;
  font-weight: 700;
  color: #007aff;
  margin: 0 0 16px 0;
}

.product-actions {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.add-to-cart-btn {
  background: #007aff;
  color: white;
  border: none;
  padding: 12px;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  transition: background-color 0.2s;
  
  &:hover:not(:disabled) {
    background: #0056cc;
  }
  
  &:disabled {
    background: #ccc;
    cursor: not-allowed;
  }
}

.view-details-btn {
  background: transparent;
  color: #007aff;
  border: 1px solid #007aff;
  padding: 10px;
  border-radius: 8px;
  text-decoration: none;
  text-align: center;
  font-weight: 500;
  transition: all 0.2s;
  
  &:hover {
    background: #007aff;
    color: white;
  }
}

@media (max-width: 768px) {
  .product-info {
    padding: 12px;
  }
  
  .product-name {
    font-size: 14px;
  }
  
  .product-price {
    font-size: 16px;
  }
}
</style>
