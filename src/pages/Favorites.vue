<template>
  <div class="favorites-page">
    <h1>Favorites</h1>
    
    <div v-if="favorites.length === 0" class="empty-favorites">
      <i class="fas fa-heart"></i>
      <h2>No favorites yet</h2>
      <p>Add products to your favorites to see them here</p>
      <router-link to="/" class="browse-products-btn">
        Browse Products
      </router-link>
    </div>
    
    <div v-else class="favorites-grid">
      <ProductCard
        v-for="product in favorites"
        :key="product.id"
        :product="product"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { useFavoritesStore } from '../stores/favorites'
import ProductCard from '../components/ProductCard.vue'

const favoritesStore = useFavoritesStore()
const { favorites } = storeToRefs(favoritesStore)
</script>

<style lang="scss" scoped>
.favorites-page {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
  
  h1 {
    font-size: 32px;
    font-weight: 700;
    color: #333;
    margin: 0 0 32px 0;
    
    @media (max-width: 768px) {
      font-size: 24px;
      margin-bottom: 24px;
    }
  }
}

.empty-favorites {
  text-align: center;
  padding: 80px 20px;
  
  i {
    font-size: 64px;
    color: #ccc;
    margin-bottom: 24px;
  }
  
  h2 {
    font-size: 24px;
    color: #333;
    margin: 0 0 12px 0;
  }
  
  p {
    color: #666;
    margin: 0 0 32px 0;
    font-size: 16px;
  }
  
  .browse-products-btn {
    background: #007aff;
    color: white;
    padding: 12px 24px;
    border-radius: 8px;
    text-decoration: none;
    font-weight: 600;
    display: inline-block;
    transition: background-color 0.2s;
    
    &:hover {
      background: #0056cc;
    }
  }
}

.favorites-grid {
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
</style>
