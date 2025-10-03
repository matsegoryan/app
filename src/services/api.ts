import type { Product, SubCategory } from '../types'

const API_BASE_URL = 'https://apple-store-backend.onrender.com'

class ApiService {
  private async makeRequest<T>(endpoint: string): Promise<T> {
    try {
      // Add timeout to prevent hanging requests
      const controller = new AbortController()
      const timeoutId = setTimeout(() => controller.abort(), 5000) // 5 second timeout
      
      const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        method: 'GET',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json',
        },
        signal: controller.signal
      })
      
      clearTimeout(timeoutId)
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status} - ${response.statusText}`)
      }
      
      const data = await response.json()
      return data
    } catch (error) {
      console.error(`API request failed for ${endpoint}:`, error)
      throw error
    }
  }

  async getProducts(): Promise<Product[]> {
    return this.makeRequest<Product[]>('/api/products/')
  }

  async getProductById(id: number): Promise<Product> {
    return this.makeRequest<Product>(`/api/products/${id}`)
  }

  async getCategoryProducts(categoryId: number): Promise<Product[]> {
    return this.makeRequest<Product[]>(`/api/category/${categoryId}`)
  }

  async getSubcategories(categoryId: number): Promise<SubCategory[]> {
    return this.makeRequest<SubCategory[]>(`/api/subcategory?category=${categoryId}`)
  }

  async getSubcategoryProducts(subcategoryId: number): Promise<Product[]> {
    return this.makeRequest<Product[]>(`/api/subcategory/${subcategoryId}`)
  }

  getImageUrl(imageName: string): string {
    // Try local images first, fallback to API
    if (imageName && imageName.includes('/images/')) {
      return imageName
    }
    if (imageName) {
      // Check if local image exists
      const localImageName = imageName.replace(/\.(jpg|jpeg|png|webp)$/i, '.jpg')
      return `/images/${localImageName}`
    }
    return `${API_BASE_URL}/image/${imageName}`
  }
}

export const apiService = new ApiService()
