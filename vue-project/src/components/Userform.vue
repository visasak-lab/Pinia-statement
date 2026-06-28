<script setup>
import { ref } from 'vue'
import { useUserStore } from '../store/userStore'

const user = useUserStore()

const name  = ref(user.name)
const age   = ref(user.age)
const email = ref(user.email)

const save = () => {
  user.updateName(name.value)
  user.updateAge(Number(age.value))
  user.updateEmail(email.value)
}
</script>

<template>
  <div class="card">
    <h2 class="card-title">User Profile</h2>

    <div class="preview">
      <div class="avatar">{{ user.name.charAt(0).toUpperCase() }}</div>
      <div>
        <p class="preview-name">{{ user.name }}</p>
        <p class="preview-meta">{{ user.email }} · Age {{ user.age }}</p>
      </div>
    </div>

    <div class="form">
      <div class="field">
        <label class="label">Name</label>
        <input v-model="name" class="text-input" type="text" />
      </div>
      <div class="field">
        <label class="label">Age</label>
        <input v-model="age" class="text-input" type="number" />
      </div>
      <div class="field">
        <label class="label">Email</label>
        <input v-model="email" class="text-input" type="email" />
      </div>
    </div>

    <button class="save-btn" @click="save">Save Changes</button>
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

.preview {
  display: flex;
  align-items: center;
  gap: 0.85rem;
  background: #f9fafb;
  padding: 0.75rem;
  border-radius: 10px;
  margin-bottom: 1.25rem;
}

.avatar {
  width: 2.6rem;
  height: 2.6rem;
  border-radius: 50%;
  background: #10b981;
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 800;
  font-size: 1.1rem;
  flex-shrink: 0;
}

.preview-name { font-weight: 600; font-size: 0.925rem; }
.preview-meta { font-size: 0.775rem; opacity: 0.55; }

.form {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  margin-bottom: 1.25rem;
}

.field { display: flex; flex-direction: column; gap: 0.25rem; }

.label {
  font-size: 0.7rem;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  opacity: 0.5;
  font-weight: 600;
}

.text-input {
  padding: 0.45rem 0.75rem;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  background: #f9fafb;
  font-size: 0.875rem;
  color: inherit;
  outline: none;
  transition: border-color 0.2s;
  width: 100%;
}
.text-input:focus { border-color: #10b981; }

.save-btn {
  width: 100%;
  padding: 0.6rem;
  background: #10b981;
  color: #fff;
  border: none;
  border-radius: 8px;
  font-size: 0.875rem;
  font-weight: 600;
  cursor: pointer;
  transition: opacity 0.15s;
}
.save-btn:hover { opacity: 0.85; }
</style>
