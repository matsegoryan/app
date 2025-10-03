<template>
  <div class="product-page">
    <LoadingSpinner v-if="loading" />
    
    <div v-else-if="error" class="error-message">
      <i class="fas fa-exclamation-triangle"></i>
      <p>{{ error }}</p>
      <router-link to="/" class="back-button">Back to Home</router-link>
    </div>
    
    <div v-else-if="product" class="product-details">
      <button @click="goBack" class="back-button">
        <i class="fas fa-arrow-left"></i>
        Back
      </button>
      
      <div class="product-content">
        <div class="product-image-section">
          <img
            :src="imageUrl"
            :alt="product.name"
            class="product-image"
            @error="handleImageError"
          />
        </div>
        
        <div class="product-info-section">
          <h1 class="product-title">{{ product.name }}</h1>
          
          <div class="product-price">${{ product.price.toFixed(2) }}</div>
          
          <p v-if="product.description" class="product-description">
            {{ product.description }}
          </p>
          
          <div class="product-meta">
            <div v-if="product.categoryName" class="meta-item">
              <strong>Category:</strong> {{ product.categoryName }}
            </div>
            <div v-if="product.subcategoryName" class="meta-item">
              <strong>Subcategory:</strong> {{ product.subcategoryName }}
            </div>
          </div>
          
          <div class="product-actions">
            <button
              @click="addToCart"
              class="add-to-cart-btn"
              :disabled="isInCart"
            >
              <i class="fas fa-shopping-cart"></i>
              {{ isInCart ? 'In Cart' : 'Add to Cart' }}
            </button>
            
            <button
              @click="toggleFavorite"
              class="favorite-btn"
              :class="{ active: isFavorite }"
            >
              <i class="fas fa-heart"></i>
              {{ isFavorite ? 'Remove from Favorites' : 'Add to Favorites' }}
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useCartStore } from '../stores/cart'
import { useFavoritesStore } from '../stores/favorites'
import { useProductsStore } from '../stores/products'
import { apiService } from '../services/api'
import LoadingSpinner from '../components/LoadingSpinner.vue'
import type { Product } from '../types'

interface Props {
  id: string
}

const props = defineProps<Props>()
const route = useRoute()
const router = useRouter()

const cartStore = useCartStore()
const favoritesStore = useFavoritesStore()
const productsStore = useProductsStore()

const product = ref<Product | null>(null)
const loading = ref(true)
const error = ref<string | null>(null)

const productId = computed(() => Number(props.id || route.params.id))

const imageUrl = computed(() => {
  if (product.value?.image) {
    return apiService.getImageUrl(product.value.image)
  }
  return 'https://via.placeholder.com/600x600?text=No+Image'
})

const isFavorite = computed(() => {
  return product.value ? favoritesStore.isFavorite(product.value.id) : false
})

const isInCart = computed(() => {
  return product.value ? cartStore.isInCart(product.value.id) : false
})

const fetchProduct = async () => {
  loading.value = true
  error.value = null
  
  try {
    product.value = await productsStore.fetchProductById(productId.value)
    if (!product.value) {
      error.value = 'Product not found'
    }
  } catch (err) {
    error.value = 'Failed to load product details'
  } finally {
    loading.value = false
  }
}

const addToCart = () => {
  if (product.value && !isInCart.value) {
    cartStore.addToCart(product.value)
  }
}

const toggleFavorite = () => {
  if (product.value) {
    favoritesStore.toggleFavorite(product.value)
  }
}

const goBack = () => {
  router.go(-1)
}

const handleImageError = (event: Event) => {
  const target = event.target as HTMLImageElement
  target.src = 'https://via.placeholder.com/600x600?text=No+Image'
}

onMounted(() => {
  fetchProduct()
})
</script>

<style lang="scss" scoped>
.product-page {
  max-width: 1000px;
  margin: 0 auto;
  padding: 20px;
}

.back-button {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: none;
  border: 1px solid #ddd;
  padding: 8px 16px;
  border-radius: 6px;
  color: #666;
  text-decoration: none;
  cursor: pointer;
  margin-bottom: 24px;
  transition: all 0.2s;
  
  &:hover {
    background: #f5f5f5;
    border-color: #ccc;
  }
}

.product-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 40px;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 24px;
  }
}

.product-image-section {
  .product-image {
    width: 100%;
    height: auto;
    border-radius: 12px;
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
  }
}

.product-info-section {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.product-title {
  font-size: 32px;
  font-weight: 700;
  color: #333;
  margin: 0;
  
  @media (max-width: 768px) {
    font-size: 24px;
  }
}

.product-price {
  font-size: 28px;
  font-weight: 700;
  color: #007aff;
  
  @media (max-width: 768px) {
    font-size: 24px;
  }
}

.product-description {
  font-size: 16px;
  line-height: 1.6;
  color: #666;
  margin: 0;
}

.product-meta {
  display: flex;
  flex-direction: column;
  gap: 8px;
  
  .meta-item {
    font-size: 14px;
    color: #666;
    
    strong {
      color: #333;
    }
  }
}

.product-actions {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.add-to-cart-btn {
  background: #007aff;
  color: white;
  border: none;
  padding: 16px;
  border-radius: 8px;
  font-size: 16px;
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

.favorite-btn {
  background: transparent;
  color: #666;
  border: 1px solid #ddd;
  padding: 14px;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 500;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  transition: all 0.2s;
  
  &:hover {
    background: #f5f5f5;
    border-color: #ccc;
  }
  
  &.active {
    color: #ff3b30;
    border-color: #ff3b30;
    
    &:hover {
      background: rgba(255, 59, 48, 0.1);
    }
  }
}

.error-message {
  text-align: center;
  padding: 60px 20px;
  color: #666;
  
  i {
    font-size: 48px;
    color: #ff3b30;
    margin-bottom: 16px;
  }
  
  p {
    margin: 0 0 16px 0;
    font-size: 18px;
  }
}
</style>
