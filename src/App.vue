<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { currentRole, saveData } from './data.js'
import AppHeader from './components/AppHeader.vue'
import AppSidebar from './components/AppSidebar.vue'

const route = useRoute()
const isLoginPage = computed(() => route.path === '/login')

function changeRole(role) {
  currentRole.value = role
  localStorage.setItem('unidoc-role', role)
  saveData()
}
</script>

<template>
  <div v-if="isLoginPage" class="login-layout">
    <router-view />
  </div>

  <div v-else class="app-shell">
    <AppSidebar :role="currentRole" />
    <div class="main-area">
      <AppHeader :role="currentRole" @role-change="changeRole" />
      <main class="page-content">
        <router-view />
      </main>
    </div>
  </div>
</template>
