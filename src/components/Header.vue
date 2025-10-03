<template>
  <header class="header">
    <div class="header-container">
      <div class="header-left">
        <router-link to="/" class="logo">
          <i class="fab fa-apple"></i>
          <span>Apple Store</span>
        </router-link>
      </div>
      
      <div class="header-center">
        <SearchBar />
      </div>
      
      <div class="header-right">
        <router-link to="/favorites" class="header-link">
          <i class="fas fa-heart"></i>
          <span class="badge" v-if="favoritesCount > 0">{{ favoritesCount }}</span>
        </router-link>
        
        <CartIcon />
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useFavoritesStore } from '../stores/favorites'
import SearchBar from './SearchBar.vue'
import CartIcon from './CartIcon.vue'

const favoritesStore = useFavoritesStore()

const favoritesCount = computed(() => favoritesStore.favorites.length)
</script>

<style lang="scss" scoped>
.header {
  background: #fff;
  border-bottom: 1px solid #e5e5e5;
  position: sticky;
  top: 0;
  z-index: 100;
  
  &-container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 20px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    height: 60px;
  }
  
  &-left, &-right {
    display: flex;
    align-items: center;
    gap: 20px;
  }
  
  &-center {
    flex: 1;
    max-width: 400px;
    margin: 0 40px;
  }
  
  &-link {
    position: relative;
    color: #333;
    text-decoration: none;
    padding: 8px;
    border-radius: 8px;
    transition: background-color 0.2s;
    
    &:hover {
      background-color: #f5f5f5;
    }
    
    .badge {
      position: absolute;
      top: -2px;
      right: -2px;
      background: #ff3b30;
      color: white;
      border-radius: 10px;
      padding: 2px 6px;
      font-size: 11px;
      font-weight: 600;
      min-width: 16px;
      text-align: center;
    }
  }
}

.logo {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #333;
  text-decoration: none;
  font-weight: 600;
  font-size: 18px;
  
  i {
    font-size: 24px;
  }
}

@media (max-width: 768px) {
  .header {
    &-container {
      padding: 0 10px;
    }
    
    &-center {
      margin: 0 20px;
    }
    
    .logo span {
      display: none;
    }
  }
}
</style>
