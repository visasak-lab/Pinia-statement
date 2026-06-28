<script setup>
import { useCounterStore } from '../store/counterStore'
import { useUserStore }    from '../store/userStore'
import { useTodoStore }    from '../store/todoStore'

const counter = useCounterStore()
const user    = useUserStore()
const todo    = useTodoStore()
</script>

<template>
  <div class="card">
    <h2 class="card-title">📊 Live Dashboard</h2>
    <p class="subtitle">Updates instantly as you interact with the other cards</p>

    <div class="sections">
      <!-- Counter -->
      <div class="section">
        <p class="section-label">Counter</p>
        <div class="row">
          <span class="key">Count</span>
          <span class="value accent">{{ counter.count }}</span>
        </div>
        <div class="row">
          <span class="key">Double</span>
          <span class="value accent">{{ counter.doubleCount }}</span>
        </div>
      </div>

      <div class="divider"></div>

      <!-- User -->
      <div class="section">
        <p class="section-label">User</p>
        <div class="row">
          <span class="key">Name</span>
          <span class="value">{{ user.name }}</span>
        </div>
        <div class="row">
          <span class="key">Age</span>
          <span class="value">{{ user.age }}</span>
        </div>
        <div class="row">
          <span class="key">Email</span>
          <span class="value">{{ user.email }}</span>
        </div>
      </div>

      <div class="divider"></div>

      <!-- Todos -->
      <div class="section">
        <p class="section-label">Todos</p>
        <div class="row">
          <span class="key">Total</span>
          <span class="value accent">{{ todo.totalTodos }}</span>
        </div>
        <div class="row">
          <span class="key">Pending</span>
          <span class="value warn">{{ todo.pendingTodos.length }}</span>
        </div>
        <div class="row">
          <span class="key">Done</span>
          <span class="value success">{{ todo.completedTodos.length }}</span>
        </div>
      </div>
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
  margin-bottom: 0.2rem;
}

.subtitle {
  font-size: 0.75rem;
  opacity: 0.45;
  margin-bottom: 1.25rem;
}

.sections {
  display: flex;
  gap: 1.25rem;
  flex-wrap: wrap;
}

.section {
  flex: 1;
  min-width: 120px;
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}

.section-label {
  font-size: 0.68rem;
  text-transform: uppercase;
  letter-spacing: 0.07em;
  opacity: 0.45;
  margin-bottom: 0.25rem;
  font-weight: 600;
}

.row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.35rem 0.6rem;
  background: #f9fafb;
  border-radius: 6px;
  font-size: 0.85rem;
}

.key   { opacity: 0.6; }
.value { font-weight: 700; }
.accent  { color: #6366f1; }
.warn    { color: #f59e0b; }
.success { color: #10b981; }

.divider {
  width: 1px;
  background: #e5e7eb;
  align-self: stretch;
}
</style>
