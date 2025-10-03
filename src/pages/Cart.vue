<template>
  <div class="cart-page">
    <h1>Shopping Cart</h1>
    
    <div v-if="items.length === 0" class="empty-cart">
      <i class="fas fa-shopping-cart"></i>
      <h2>Your cart is empty</h2>
      <p>Add some products to get started</p>
      <router-link to="/" class="continue-shopping-btn">
        Continue Shopping
      </router-link>
    </div>
    
    <div v-else class="cart-content">
      <div class="cart-items">
        <div
          v-for="item in items"
          :key="item.product.id"
          class="cart-item"
        >
          <div class="item-image">
            <img
              :src="getImageUrl(item.product.image)"
              :alt="item.product.name"
              @error="handleImageError"
            />
          </div>
          
          <div class="item-info">
            <h3 class="item-name">{{ item.product.name }}</h3>
            <p class="item-price">${{ item.product.price.toFixed(2) }}</p>
          </div>
          
          <div class="item-controls">
            <div class="quantity-controls">
              <button
                @click="decreaseQuantity(item.product.id)"
                class="quantity-btn"
              >
                <i class="fas fa-minus"></i>
              </button>
              <span class="quantity">{{ item.quantity }}</span>
              <button
                @click="increaseQuantity(item.product.id)"
                class="quantity-btn"
              >
                <i class="fas fa-plus"></i>
              </button>
            </div>
            
            <button
              @click="removeFromCart(item.product.id)"
              class="remove-btn"
            >
              <i class="fas fa-trash"></i>
            </button>
          </div>
          
          <div class="item-total">
            ${{ (item.product.price * item.quantity).toFixed(2) }}
          </div>
        </div>
      </div>
      
      <div class="cart-summary">
        <div class="summary-content">
          <div class="summary-row">
            <span>Subtotal ({{ totalItems }} items)</span>
            <span class="summary-price">${{ totalPrice.toFixed(2) }}</span>
          </div>
          
          <div class="summary-actions">
            <button @click="clearCart" class="clear-cart-btn">
              Clear Cart
            </button>
            <button class="checkout-btn">
              Proceed to Checkout
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { storeToRefs } from 'pinia'
import { useCartStore } from '../stores/cart'
import { apiService } from '../services/api'

const cartStore = useCartStore()
const { items, totalItems, totalPrice } = storeToRefs(cartStore)

const getImageUrl = (imageName: string | undefined) => {
  if (imageName) {
    return apiService.getImageUrl(imageName)
  }
  return 'https://via.placeholder.com/100x100?text=No+Image'
}

const increaseQuantity = (productId: number) => {
  const item = items.value.find(item => item.product.id === productId)
  if (item) {
    cartStore.updateQuantity(productId, item.quantity + 1)
  }
}

const decreaseQuantity = (productId: number) => {
  const item = items.value.find(item => item.product.id === productId)
  if (item && item.quantity > 1) {
    cartStore.updateQuantity(productId, item.quantity - 1)
  }
}

const removeFromCart = (productId: number) => {
  cartStore.removeFromCart(productId)
}

const clearCart = () => {
  if (confirm('Are you sure you want to clear your cart?')) {
    cartStore.clearCart()
  }
}

const handleImageError = (event: Event) => {
  const target = event.target as HTMLImageElement
  target.src = 'https://via.placeholder.com/100x100?text=No+Image'
}
</script>

<style lang="scss" scoped>
.cart-page {
  max-width: 1000px;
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

.empty-cart {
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
  
  .continue-shopping-btn {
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

.cart-content {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 32px;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 24px;
  }
}

.cart-items {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.cart-item {
  display: grid;
  grid-template-columns: 80px 1fr auto auto;
  gap: 16px;
  align-items: center;
  background: white;
  padding: 16px;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  
  @media (max-width: 768px) {
    grid-template-columns: 60px 1fr;
    grid-template-rows: auto auto;
    gap: 12px;
  }
}

.item-image {
  img {
    width: 80px;
    height: 80px;
    object-fit: cover;
    border-radius: 8px;
    
    @media (max-width: 768px) {
      width: 60px;
      height: 60px;
    }
  }
}

.item-info {
  .item-name {
    font-size: 16px;
    font-weight: 600;
    color: #333;
    margin: 0 0 4px 0;
  }
  
  .item-price {
    font-size: 14px;
    color: #666;
    margin: 0;
  }
}

.item-controls {
  display: flex;
  align-items: center;
  gap: 12px;
  
  @media (max-width: 768px) {
    grid-column: 1 / -1;
    justify-content: space-between;
  }
}

.quantity-controls {
  display: flex;
  align-items: center;
  gap: 8px;
  
  .quantity-btn {
    width: 32px;
    height: 32px;
    border: 1px solid #ddd;
    background: white;
    border-radius: 4px;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 12px;
    
    &:hover {
      background: #f5f5f5;
    }
  }
  
  .quantity {
    font-weight: 600;
    min-width: 24px;
    text-align: center;
  }
}

.remove-btn {
  background: #ff3b30;
  color: white;
  border: none;
  width: 32px;
  height: 32px;
  border-radius: 4px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  
  &:hover {
    background: #d12b20;
  }
}

.item-total {
  font-size: 16px;
  font-weight: 600;
  color: #333;
  
  @media (max-width: 768px) {
    grid-column: 2;
    grid-row: 1;
    justify-self: end;
  }
}

.cart-summary {
  background: white;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  height: fit-content;
  
  .summary-content {
    padding: 24px;
  }
  
  .summary-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 24px;
    font-size: 18px;
    
    .summary-price {
      font-weight: 700;
      color: #007aff;
    }
  }
  
  .summary-actions {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }
  
  .clear-cart-btn {
    background: transparent;
    color: #ff3b30;
    border: 1px solid #ff3b30;
    padding: 12px;
    border-radius: 8px;
    cursor: pointer;
    font-weight: 500;
    transition: all 0.2s;
    
    &:hover {
      background: rgba(255, 59, 48, 0.1);
    }
  }
  
  .checkout-btn {
    background: #007aff;
    color: white;
    border: none;
    padding: 16px;
    border-radius: 8px;
    cursor: pointer;
    font-weight: 600;
    font-size: 16px;
    transition: background-color 0.2s;
    
    &:hover {
      background: #0056cc;
    }
  }
}
</style>
