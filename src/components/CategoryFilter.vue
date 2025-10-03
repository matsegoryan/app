<template>
  <div class="category-filter">
    <div class="filter-group">
      <label for="category-select">Category:</label>
      <select
        id="category-select"
        v-model="selectedCategory"
        @change="handleCategoryChange"
        class="filter-select"
      >
        <option value="">All Categories</option>
        <option
          v-for="category in categories"
          :key="category.id"
          :value="category.id"
        >
          {{ category.name }}
        </option>
      </select>
    </div>
    
    <div v-if="subcategories.length > 0" class="filter-group">
      <label for="subcategory-select">Subcategory:</label>
      <select
        id="subcategory-select"
        v-model="selectedSubcategory"
        @change="handleSubcategoryChange"
        class="filter-select"
      >
        <option value="">All Subcategories</option>
        <option
          v-for="subcategory in subcategories"
          :key="subcategory.id"
          :value="subcategory.id"
        >
          {{ subcategory.name }}
        </option>
      </select>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import { useProductsStore } from '../stores/products'

const productsStore = useProductsStore()
const { categories, subcategories } = storeToRefs(productsStore)

const selectedCategory = ref<number | ''>('')
const selectedSubcategory = ref<number | ''>('')

const handleCategoryChange = () => {
  const categoryId = selectedCategory.value === '' ? null : Number(selectedCategory.value)
  productsStore.setCategory(categoryId)
  selectedSubcategory.value = '' // Reset subcategory when category changes
}

const handleSubcategoryChange = () => {
  const subcategoryId = selectedSubcategory.value === '' ? null : Number(selectedSubcategory.value)
  productsStore.setSubcategory(subcategoryId)
}

onMounted(() => {
  selectedCategory.value = productsStore.selectedCategory || ''
  selectedSubcategory.value = productsStore.selectedSubcategory || ''
})
</script>

<style lang="scss" scoped>
.category-filter {
  display: flex;
  gap: 16px;
  align-items: end;
  
  @media (max-width: 768px) {
    flex-direction: column;
    align-items: stretch;
    gap: 12px;
  }
}

.filter-group {
  display: flex;
  flex-direction: column;
  gap: 4px;
  
  label {
    font-size: 14px;
    font-weight: 500;
    color: #333;
  }
}

.filter-select {
  padding: 8px 12px;
  border: 1px solid #ddd;
  border-radius: 6px;
  font-size: 14px;
  background: white;
  min-width: 150px;
  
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
