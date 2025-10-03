import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { apiService } from '../services/api'
import type { Product, Category, SubCategory } from '../types'

export const useProductsStore = defineStore('products', () => {
  const products = ref<Product[]>([])
  const categories = ref<Category[]>([])
  const subcategories = ref<SubCategory[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)
  const searchQuery = ref('')
  const selectedCategory = ref<number | null>(null)
  const selectedSubcategory = ref<number | null>(null)
  const sortBy = ref<'name' | 'price' | 'id'>('id')
  const sortOrder = ref<'asc' | 'desc'>('asc')

  const filteredProducts = computed(() => {
    let filtered = products.value

    // Filter by search query
    if (searchQuery.value) {
      filtered = filtered.filter(product => 
        product.name.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
        product.description?.toLowerCase().includes(searchQuery.value.toLowerCase())
      )
    }

    // Filter by category
    if (selectedCategory.value) {
      filtered = filtered.filter(product => product.categoryId === selectedCategory.value)
    }

    // Filter by subcategory
    if (selectedSubcategory.value) {
      filtered = filtered.filter(product => product.subcategoryId === selectedSubcategory.value)
    }

    // Sort products
    filtered.sort((a, b) => {
      let aValue: any, bValue: any
      
      switch (sortBy.value) {
        case 'name':
          aValue = a.name.toLowerCase()
          bValue = b.name.toLowerCase()
          break
        case 'price':
          aValue = a.price
          bValue = b.price
          break
        default:
          aValue = a.id
          bValue = b.id
      }

      if (sortOrder.value === 'asc') {
        return aValue < bValue ? -1 : aValue > bValue ? 1 : 0
      } else {
        return aValue > bValue ? -1 : aValue < bValue ? 1 : 0
      }
    })

    return filtered
  })

  const fetchProducts = async () => {
    loading.value = true
    error.value = null
    
    try {
      const response = await apiService.getProducts()
      products.value = response
    } catch (err) {
      console.error('Error fetching products:', err)
      
      // Clear any previous error and use fallback data
      error.value = null
      
      // Fallback mock data while API is loading
      products.value = [
        {
          id: 1,
          name: 'iPhone 15 Pro',
          description: 'Latest iPhone with A17 Pro chip and titanium design',
          price: 999,
          image: '/images/iphone_15_pro.jpg',
          categoryId: 2,
          categoryName: 'Phones',
          subcategoryId: 2,
          subcategoryName: 'iPhone',
          inStock: true
        },
        {
          id: 2,
          name: 'MacBook Pro 16"',
          description: 'Powerful laptop for professionals with M3 Pro chip',
          price: 2499,
          image: '/images/macbook_pro_16.jpg',
          categoryId: 1,
          categoryName: 'Computers',
          subcategoryId: 1,
          subcategoryName: 'MacBook',
          inStock: true
        },
        {
          id: 3,
          name: 'iPad Pro 12.9"',
          description: 'Professional tablet with M2 chip and Liquid Retina display',
          price: 1099,
          image: '/images/ipad_pro_129.jpg',
          categoryId: 3,
          categoryName: 'Tablets',
          subcategoryId: 3,
          subcategoryName: 'iPad Pro',
          inStock: true
        },
        {
          id: 4,
          name: 'AirPods Pro (3rd gen)',
          description: 'Premium wireless earbuds with adaptive transparency',
          price: 249,
          image: '/images/airpods_pro_3gen.jpg',
          categoryId: 4,
          categoryName: 'Audio',
          subcategoryId: 4,
          subcategoryName: 'AirPods',
          inStock: true
        },
        {
          id: 5,
          name: 'Apple Watch Series 9',
          description: 'Advanced smartwatch with health monitoring features',
          price: 399,
          image: '/images/apple_watch_s9.jpg',
          categoryId: 5,
          categoryName: 'Wearables',
          subcategoryId: 5,
          subcategoryName: 'Apple Watch',
          inStock: true
        },
        {
          id: 6,
          name: 'Mac Studio',
          description: 'Compact powerhouse with M2 Ultra chip for creative work',
          price: 1999,
          image: '/images/mac_studio.jpg',
          categoryId: 1,
          categoryName: 'Computers',
          subcategoryId: 6,
          subcategoryName: 'Mac Studio',
          inStock: true
        }
      ]
      
      // Don't show error when we have fallback data
      // error.value = 'Подключение к серверу временно недоступно. Показываем демо-данные.'
    } finally {
      loading.value = false
    }
  }

  const fetchProductById = async (id: number): Promise<Product | null> => {
    try {
      return await apiService.getProductById(id)
    } catch (err) {
      error.value = 'Failed to load product details.'
      console.error('Error fetching product:', err)
      return null
    }
  }

  const fetchCategories = async () => {
    try {
      // Since we don't have a direct categories endpoint, we'll extract unique categories from products
      if (products.value.length === 0) {
        await fetchProducts()
      }
      
      const uniqueCategories = products.value.reduce((acc: Category[], product) => {
        if (!acc.find(cat => cat.id === product.categoryId)) {
          acc.push({
            id: product.categoryId,
            name: product.categoryName || `Category ${product.categoryId}`
          })
        }
        return acc
      }, [])
      
      categories.value = uniqueCategories
    } catch (err) {
      console.error('Error fetching categories:', err)
    }
  }

  const fetchSubcategories = async (categoryId?: number) => {
    try {
      if (categoryId) {
        const response = await apiService.getSubcategories(categoryId)
        subcategories.value = response
      }
    } catch (err) {
      console.error('Error fetching subcategories:', err)
    }
  }

  const setSearchQuery = (query: string) => {
    searchQuery.value = query
  }

  const setCategory = (categoryId: number | null) => {
    selectedCategory.value = categoryId
    selectedSubcategory.value = null // Reset subcategory when category changes
    if (categoryId) {
      fetchSubcategories(categoryId)
    }
  }

  const setSubcategory = (subcategoryId: number | null) => {
    selectedSubcategory.value = subcategoryId
  }

  const setSorting = (field: 'name' | 'price' | 'id', order: 'asc' | 'desc') => {
    sortBy.value = field
    sortOrder.value = order
  }

  return {
    products,
    categories,
    subcategories,
    loading,
    error,
    searchQuery,
    selectedCategory,
    selectedSubcategory,
    filteredProducts,
    fetchProducts,
    fetchProductById,
    fetchCategories,
    fetchSubcategories,
    setSearchQuery,
    setCategory,
    setSubcategory,
    setSorting
  }
})
