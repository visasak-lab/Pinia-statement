import { defineStore } from 'pinia'

export const useCartStore = defineStore('cart', {
  state: () => ({
    products: [
      {
        id: 1,
        name: 'Laptop',
        price: 1000
      },
      {
        id: 2,
        name: 'Mouse',
        price: 50
      },
      {
        id: 3,
        name: 'Keyboard',
        price: 120
      }
    ],

    cart: []
  }),

  getters: {
    totalItems: (state) => state.cart.length,

    totalPrice: (state) =>
      state.cart.reduce(
        (total, item) => total + item.price,
        0
      )
  },

  actions: {
    addToCart(product) {
      this.cart.push(product)
    },

    removeFromCart(id) {
      this.cart = this.cart.filter(
        item => item.id !== id
      )
    },

    clearCart() {
      this.cart = []
    }
  }
})