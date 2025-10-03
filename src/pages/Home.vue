<template>
  <div class="home">
    <div class="hero-section">
      <h1>Welcome to Apple Store</h1>
      <p>Discover the latest Apple products and accessories</p>
    </div>
    
    <ProductGrid />
  </div>
</template>

<script setup lang="ts">
import ProductGrid from '../components/ProductGrid.vue'
</script>

<style lang="scss" scoped>
.home {
  width: 100%;
}

.hero-section {
  text-align: center;
  padding: 40px 0 60px 0;
  
  h1 {
    font-size: 36px;
    font-weight: 700;
    color: #333;
    margin: 0 0 16px 0;
    
    @media (max-width: 768px) {
      font-size: 28px;
    }
  }
  
  p {
    font-size: 18px;
    color: #666;
    margin: 0;
    
    @media (max-width: 768px) {
      font-size: 16px;
    }
  }
}
</style>
