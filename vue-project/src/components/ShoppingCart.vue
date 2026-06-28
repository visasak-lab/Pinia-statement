<script setup>
import { useCartStore } from '../store/cartStore'

const cartStore = useCartStore()
</script>

<template>
  <div class="card">
    <h2 class="card-title">Shopping Cart</h2>

    <p class="section-label">Products</p>
    <div v-for="product in cartStore.products" :key="product.id" class="row">
      <span class="row-name">{{ product.name }}</span>
      <span class="row-price">${{ product.price }}</span>
      <button class="btn btn-green" @click="cartStore.addToCart(product)">Add</button>
    </div>

    <div class="divider"></div>

    <p class="section-label">
      Cart <span class="badge">{{ cartStore.totalItems }}</span>
    </p>

    <div v-if="cartStore.cart.length">
      <div v-for="item in cartStore.cart" :key="item.id" class="row">
        <span class="row-name">{{ item.name }}</span>
        <span class="row-price">${{ item.price }}</span>
        <button class="btn btn-red" @click="cartStore.removeFromCart(item.id)">Remove</button>
      </div>
    </div>
    <p v-else class="empty">Cart is empty</p>

    <div class="cart-footer">
      <span>Total: <strong>${{ cartStore.totalPrice }}</strong></span>
      <button class="btn btn-ghost" @click="cartStore.clearCart">Clear</button>
    </div>
  </div>
</template>

<style scoped>
.card {
  background: #fff;
  border-radius: 12px;
  padding: 1.5rem;
  box-shadow: 0 1px 4px rgba(0,0,0,.08);
}

.card-title {
  font-size: 1rem;
  font-weight: 700;
  margin-bottom: 1rem;
}

.section-label {
  font-size: 0.7rem;
  text-transform: uppercase;
  letter-spacing: 0.07em;
  opacity: 0.5;
  margin: 0.75rem 0 0.4rem;
  display: flex;
  align-items: center;
  gap: 0.4rem;
}

.badge {
  background: #10b981;
  color: #fff;
  border-radius: 99px;
  font-size: 0.65rem;
  padding: 0.1rem 0.4rem;
  font-weight: 700;
  opacity: 1;
}

.row {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  padding: 0.45rem 0.6rem;
  border-radius: 8px;
  margin-bottom: 0.3rem;
  background: #f9fafb;
}

.row-name { flex: 1; font-size: 0.875rem; }
.row-price { font-size: 0.875rem; font-weight: 600; color: #10b981; }

.divider {
  height: 1px;
  background: #e5e7eb;
  margin: 0.85rem 0;
}

.empty { font-size: 0.8rem; opacity: 0.45; padding: 0.3rem 0; }

.cart-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 0.85rem;
  padding-top: 0.75rem;
  border-top: 1px solid #e5e7eb;
  font-size: 0.9rem;
}

.btn {
  padding: 0.3rem 0.75rem;
  border-radius: 7px;
  border: 1px solid transparent;
  font-size: 0.775rem;
  font-weight: 500;
  cursor: pointer;
  transition: opacity 0.15s;
}
.btn:hover { opacity: 0.82; }
.btn-green { background: #10b981; color: #fff; }
.btn-red   { background: #ef4444; color: #fff; }
.btn-ghost {
  background: transparent;
  border-color: #d1d5db;
  color: inherit;
}
</style>
