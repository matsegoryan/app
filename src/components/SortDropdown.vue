<template>
  <div class="sort-dropdown">
    <label for="sort-select">Sort by:</label>
    <select
      id="sort-select"
      v-model="sortValue"
      @change="handleSortChange"
      class="sort-select"
    >
      <option value="id-asc">Default</option>
      <option value="name-asc">Name (A-Z)</option>
      <option value="name-desc">Name (Z-A)</option>
      <option value="price-asc">Price (Low to High)</option>
      <option value="price-desc">Price (High to Low)</option>
    </select>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useProductsStore } from '../stores/products'

const productsStore = useProductsStore()
const sortValue = ref('id-asc')

const handleSortChange = () => {
  const [field, order] = sortValue.value.split('-') as ['name' | 'price' | 'id', 'asc' | 'desc']
  productsStore.setSorting(field, order)
}
</script>

<style lang="scss" scoped>
.sort-dropdown {
  display: flex;
  flex-direction: column;
  gap: 4px;
  
  label {
    font-size: 14px;
    font-weight: 500;
    color: #333;
  }
}

.sort-select {
  padding: 8px 12px;
  border: 1px solid #ddd;
  border-radius: 6px;
  font-size: 14px;
  background: white;
  min-width: 180px;
  
  &:focus {
    outline: none;
    border-color: #007aff;
    box-shadow: 0 0 0 2px rgba(0, 122, 255, 0.1);
  }
  
  @media (max-width: 768px) {
    min-width: unset;
    width: 100%;
  }
}
</style>
