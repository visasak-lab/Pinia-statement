<script setup lang="ts">
import { watchEffect } from 'vue'
import Counter from './components/Counter.vue'
import ShoppingCart from './components/ShoppingCart.vue'
import TodoList from './components/TodoList.vue'
import Userform from './components/Userform.vue'
import ThemeToggle from './components/ThemeToggle.vue'
import Dashboard from './components/Dashboard.vue'
import { useThemeStore } from './store/themeStore'

const theme = useThemeStore()

// Apply dark class to <body> so the entire page switches
watchEffect(() => {
  if (theme.darkMode) {
    document.body.classList.add('dark')
  } else {
    document.body.classList.remove('dark')
  }
})
</script>

<template>
  <div class="app-wrapper">
    <header class="app-header">
      <img alt="Vue logo" class="logo" src="./assets/logo.svg" width="40" height="40" />
      <h1>Pinia Dashboard</h1>
    </header>

    <main class="app-grid">
      <Counter />
      <ShoppingCart />
      <TodoList />
      <Userform />
      <Dashboard />
      <ThemeToggle />
    </main>
  </div>
</template>

<style>
*, *::before, *::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  font-size: 15px;
  background: #f4f6f9;
  color: #1f2937;
  min-height: 100vh;
  transition: background 0.3s, color 0.3s;
}

/* ── Dark mode: applied to entire page via body.dark ── */
body.dark {
  background: #111827;
  color: #f9fafb;
}

body.dark .card {
  background: #1e293b !important;
  box-shadow: none !important;
  border: 1px solid rgba(255, 255, 255, 0.07) !important;
}

body.dark .row,
body.dark .todo-item,
body.dark .preview,
body.dark .theme-preview {
  background: #0f172a !important;
}

body.dark .text-input {
  background: #0f172a !important;
  border-color: #374151 !important;
  color: #f9fafb !important;
}

body.dark .divider {
  background: #374151 !important;
}

body.dark .cart-footer {
  border-color: #374151 !important;
}

body.dark .btn-ghost,
body.dark .toggle-btn {
  border-color: #374151 !important;
}

body.dark .toggle-btn:hover {
  background: rgba(255, 255, 255, 0.07) !important;
}
</style>

<style scoped>
.app-wrapper {
  max-width: 1000px;
  margin: 0 auto;
  padding: 2rem 1.5rem;
}

.app-header {
  display: flex;
  align-items: center;
  gap: 0.85rem;
  margin-bottom: 2rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid rgba(0, 0, 0, 0.08);
}

body.dark .app-header {
  border-color: rgba(255, 255, 255, 0.08);
}

.app-header h1 {
  font-size: 1.4rem;
  font-weight: 700;
}

.app-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
}

.app-grid > :nth-child(5),
.app-grid > :nth-child(6) {
  grid-column: 1 / -1;
}

@media (max-width: 680px) {
  .app-grid {
    grid-template-columns: 1fr;
  }
  .app-grid > :nth-child(5),
  .app-grid > :nth-child(6) {
    grid-column: 1;
  }
}
</style>
