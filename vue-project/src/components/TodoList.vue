<script setup>
import { ref } from 'vue'
import { useTodoStore } from '../store/todoStore'

const todoStore = useTodoStore()
const title = ref('')

const addTodo = () => {
  if (!title.value.trim()) return
  todoStore.addTodo(title.value)
  title.value = ''
}
</script>

<template>
  <div class="card">
    <h2 class="card-title">Todo List</h2>

    <div class="stats">
      <span>Total <strong>{{ todoStore.totalTodos }}</strong></span>
      <span>Pending <strong>{{ todoStore.pendingTodos.length }}</strong></span>
      <span>Done <strong>{{ todoStore.completedTodos.length }}</strong></span>
    </div>

    <div class="input-row">
      <input v-model="title" class="text-input" placeholder="Add a task..." @keyup.enter="addTodo" />
      <button class="btn btn-green" @click="addTodo">Add</button>
    </div>

    <ul class="todo-list" v-if="todoStore.todos.length">
      <li
        v-for="todo in todoStore.todos"
        :key="todo.id"
        class="todo-item"
        :class="{ done: todo.completed }"
      >
        <input type="checkbox" class="checkbox" :checked="todo.completed" @change="todoStore.toggleTodo(todo.id)" />
        <span class="todo-title">{{ todo.title }}</span>
        <button class="delete-btn" @click="todoStore.deleteTodo(todo.id)">✕</button>
      </li>
    </ul>
    <p v-else class="empty">No tasks yet</p>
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

.stats {
  display: flex;
  gap: 1.25rem;
  font-size: 0.78rem;
  opacity: 0.6;
  margin-bottom: 0.85rem;
}
.stats strong { font-weight: 700; opacity: 1; }

.input-row {
  display: flex;
  gap: 0.5rem;
  margin-bottom: 1rem;
}

.text-input {
  flex: 1;
  padding: 0.45rem 0.75rem;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  background: #f9fafb;
  font-size: 0.875rem;
  color: inherit;
  outline: none;
  transition: border-color 0.2s;
}
.text-input:focus { border-color: #10b981; }

.todo-list {
  list-style: none;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

.todo-item {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  padding: 0.45rem 0.65rem;
  background: #f9fafb;
  border-radius: 8px;
  transition: opacity 0.2s;
}
.todo-item.done { opacity: 0.45; }

.checkbox {
  width: 1rem;
  height: 1rem;
  cursor: pointer;
  accent-color: #10b981;
  flex-shrink: 0;
}

.todo-title { flex: 1; font-size: 0.875rem; }
.todo-item.done .todo-title { text-decoration: line-through; }

.delete-btn {
  background: transparent;
  border: none;
  color: #ef4444;
  cursor: pointer;
  font-size: 0.75rem;
  padding: 0.15rem 0.35rem;
  border-radius: 5px;
  transition: background 0.15s;
}
.delete-btn:hover { background: rgba(239,68,68,.1); }

.empty { font-size: 0.82rem; opacity: 0.45; }

.btn {
  padding: 0.45rem 0.9rem;
  border-radius: 8px;
  border: none;
  font-size: 0.825rem;
  font-weight: 500;
  cursor: pointer;
  transition: opacity 0.15s;
}
.btn:hover { opacity: 0.82; }
.btn-green { background: #10b981; color: #fff; }
</style>
