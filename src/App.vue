<script setup lang="ts">
import { computed, provide, ref } from 'vue'
import { useRoute } from 'vue-router'
import AppSidebar from './components/AppSidebar.vue'
import AppHeader from './components/AppHeader.vue'
const route = useRoute()
const role = ref(localStorage.getItem('unidoc-role') || 'Admin')
provide('unidoc-role', role)
const isLogin = computed(() => route.path === '/login')
function setRole(value: string) { role.value = value; localStorage.setItem('unidoc-role', value) }
</script>
<template><div v-if="isLogin" class="login-layout"><router-view /></div><div v-else class="app-shell"><AppSidebar :role="role" /><div class="main-area"><AppHeader :role="role" @role-change="setRole"/><main class="page-content"><router-view /></main></div></div></template>
