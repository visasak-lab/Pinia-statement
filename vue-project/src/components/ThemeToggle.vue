<script setup>
import { useThemeStore } from '../store/themeStore'

const theme = useThemeStore()
</script>

<template>
  <div class="card">
    <h2 class="card-title">Theme</h2>

    <div class="theme-preview">
      <span class="theme-icon">{{ theme.darkMode ? '🌙' : '☀️' }}</span>
      <span class="theme-label">{{ theme.darkMode ? 'Dark Mode is ON' : 'Light Mode is ON' }}</span>
    </div>

    <button class="toggle-btn" @click="theme.toggleTheme">
      {{ theme.darkMode ? '☀️ Switch to Light' : '🌙 Switch to Dark' }}
    </button>
  </div>
</template>

<style scoped>
.card {
  background: #fff;
  border-radius: 12px;
  padding: 1.5rem;
  box-shadow: 0 1px 4px rgba(0,0,0,.08);
  display: flex;
  align-items: center;
  gap: 1.5rem;
}

.card-title {
  font-size: 1rem;
  font-weight: 700;
  white-space: nowrap;
}

.theme-preview {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  flex: 1;
  padding: 0.6rem 1rem;
  border-radius: 8px;
  background: #f9fafb;
}

.theme-icon { font-size: 1.4rem; }
.theme-label { font-size: 0.9rem; font-weight: 500; }

.toggle-btn {
  padding: 0.5rem 1.25rem;
  border-radius: 8px;
  border: 1px solid #d1d5db;
  background: transparent;
  font-size: 0.85rem;
  font-weight: 500;
  cursor: pointer;
  color: inherit;
  white-space: nowrap;
  transition: background 0.2s;
}
.toggle-btn:hover { background: rgba(0,0,0,.05); }
</style>
