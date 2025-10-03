export interface Product {
  id: number
  name: string
  description?: string
  price: number
  image?: string
  categoryId: number
  categoryName?: string
  subcategoryId?: number
  subcategoryName?: string
  inStock?: boolean
  specifications?: Record<string, any>
}

export interface Category {
  id: number
  name: string
}

export interface SubCategory {
  id: number
  name: string
  categoryId: number
}

export interface CartItem {
  product: Product
  quantity: number
}
