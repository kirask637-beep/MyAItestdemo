<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { currentRole } from '../data.js'

const router = useRouter()
const email = ref('alex.morgan@university.edu')
const password = ref('')
const role = ref(currentRole.value)

function login() {
  currentRole.value = role.value
  localStorage.setItem('unidoc-role', role.value)
  router.push('/dashboard')
}
</script>

<template>
  <div class="login-screen">
    <div class="login-brand">
      <span class="brand-mark">U</span>
      <span>Uni<span>Doc</span><small>ACADEMIC PORTAL</small></span>
    </div>

    <div class="login-card">
      <div class="welcome-icon">✦</div>
      <h1>Welcome back</h1>
      <p>Sign in to access your academic workspace.</p>
      <form @submit.prevent="login">
        <label>Email address</label>
        <input v-model="email" type="email" required />
        <label>Password</label>
        <input v-model="password" type="password" required />
        <div class="login-row">
          <label class="role-label">Demo role</label>
          <span class="demo-note">Choose a role to preview the portal</span>
        </div>
        <select v-model="role" class="full-select">
          <option>Admin</option>
          <option>Teacher</option>
          <option>Student</option>
        </select>
        <button class="button primary full-button" type="submit">Sign in to UniDoc →</button>
      </form>
      <div class="demo-banner">Demo mode — any email and password will work.</div>
    </div>

    <footer class="login-footer">© 2026 UniDoc · University document sharing portal</footer>
  </div>
</template>
