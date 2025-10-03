<template>
  <router-link to="/cart" class="cart-icon">
    <i class="fas fa-shopping-cart"></i>
    <span class="badge" v-if="totalItems > 0">{{ totalItems }}</span>
  </router-link>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useCartStore } from '../stores/cart'

const cartStore = useCartStore()
const totalItems = computed(() => cartStore.totalItems)
</script>

<style lang="scss" scoped>
.cart-icon {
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
</style>
