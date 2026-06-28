<script setup>
import { useCounterStore } from '../store/counterStore'

const counter = useCounterStore()
</script>

<template>
  <div class="card">
    <h2 class="card-title">Counter</h2>

    <div class="stat-row">
      <div class="stat">
        <span class="stat-label">Count</span>
        <span class="stat-value">{{ counter.count }}</span>
      </div>
      <div class="stat">
        <span class="stat-label">Double</span>
        <span class="stat-value">{{ counter.doubleCount }}</span>
      </div>
    </div>

    <div class="btn-row">
      <button class="btn btn-green" @click="counter.increment">+ Increment</button>
      <button class="btn btn-red"   @click="counter.decrement">− Decrement</button>
      <button class="btn btn-ghost" @click="counter.reset">Reset</button>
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
  margin-bottom: 1.25rem;
}

.stat-row {
  display: flex;
  gap: 2rem;
  margin-bottom: 1.25rem;
}

.stat { display: flex; flex-direction: column; gap: 0.2rem; }

.stat-label {
  font-size: 0.7rem;
  text-transform: uppercase;
  letter-spacing: 0.07em;
  opacity: 0.5;
}

.stat-value {
  font-size: 2.4rem;
  font-weight: 800;
  line-height: 1;
}

.btn-row { display: flex; flex-wrap: wrap; gap: 0.5rem; }

.btn {
  padding: 0.45rem 1rem;
  border-radius: 8px;
  border: 1px solid transparent;
  font-size: 0.825rem;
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
