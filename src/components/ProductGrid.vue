<template>
  <div class="product-grid-container">
    <div class="filters-bar">
      <CategoryFilter />
      <SortDropdown />
    </div>
    
    <LoadingSpinner v-if="loading" />
    
    <div v-else-if="error" class="error-message">
      <i class="fas fa-exclamation-triangle"></i>
      <p>{{ error }}</p>
      <button @click="retry" class="retry-button">Try Again</button>
    </div>
    
    <div v-else-if="filteredProducts.length === 0" class="empty-state">
      <i class="fas fa-search"></i>
      <h3>No products found</h3>
      <p>Try adjusting your search or filters</p>
    </div>
    
    <div v-else class="product-grid">
      <ProductCard
        v-for="product in filteredProducts"
        :key="product.id"
        :product="product"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import { useProductsStore } from '../stores/products'
import ProductCard from './ProductCard.vue'
import CategoryFilter from './CategoryFilter.vue'
import SortDropdown from './SortDropdown.vue'
import LoadingSpinner from './LoadingSpinner.vue'

const productsStore = useProductsStore()
const { filteredProducts, loading, error } = storeToRefs(productsStore)

const retry = () => {
  productsStore.fetchProducts()
}

onMounted(() => {
  if (filteredProducts.value.length === 0) {
    productsStore.fetchProducts()
    productsStore.fetchCategories()
  }
})
</script>

<style lang="scss" scoped>
.product-grid-container {
  width: 100%;
}

.filters-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  gap: 16px;
  
  @media (max-width: 768px) {
    flex-direction: column;
    align-items: stretch;
  }
}

.product-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 24px;
  
  @media (max-width: 768px) {
    grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
    gap: 16px;
  }
  
  @media (max-width: 480px) {
    grid-template-columns: 1fr;
  }
}

.error-message {
  text-align: center;
  padding: 40px;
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
  
  .retry-button {
    background: #007aff;
    color: white;
    border: none;
    padding: 12px 24px;
    border-radius: 8px;
    cursor: pointer;
    font-weight: 600;
    
    &:hover {
      background: #0056cc;
    }
  }
}

.empty-state {
  text-align: center;
  padding: 60px 20px;
  color: #666;
  
  i {
    font-size: 64px;
    color: #ccc;
    margin-bottom: 24px;
  }
  
  h3 {
    margin: 0 0 12px 0;
    font-size: 24px;
    color: #333;
  }
  
  p {
    margin: 0;
    font-size: 16px;
  }
}
</style>
