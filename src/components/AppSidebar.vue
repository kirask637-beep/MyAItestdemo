<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { users } from '../data.js'

const props = defineProps({ role: { type: String, required: true } })
const route = useRoute()

const currentUser = computed(() => {
  for (const user of users.value) {
    if (user.role === props.role) return user
  }
  return users.value[0]
})

const pages = [
  { label: 'Overview', icon: '◫', path: '/dashboard' },
  { label: 'Document library', icon: '▤', path: '/documents' },
  { label: 'Assignments', icon: '✓', path: '/assignments' },
  { label: 'Upload document', icon: '↑', path: '/upload' },
  { label: 'Approvals', icon: '✓', path: '/approvals', staffOnly: true },
  { label: 'Academic setup', icon: '⌂', path: '/academic', adminOnly: true },
  { label: 'User management', icon: '♙', path: '/users', adminOnly: true },
]
</script>

<template>
  <aside class="sidebar">
    <router-link class="brand" to="/dashboard">
      <span class="brand-mark">U</span>
      <span>Uni<span>Doc</span><small>ACADEMIC PORTAL</small></span>
    </router-link>

    <div class="side-label">WORKSPACE</div>
    <nav>
      <template v-for="page in pages" :key="page.path">
        <router-link
          v-if="(!page.adminOnly || role === 'Admin') && (!page.staffOnly || role === 'Admin' || role === 'Teacher')"
          :to="page.path"
          class="nav-link"
          :class="{ active: route.path === page.path }"
        >
          <span class="nav-icon">{{ page.icon }}</span>
          {{ page.label }}
        </router-link>
      </template>
    </nav>

    <div class="side-bottom">
      <div class="help-card">
        <span class="help-icon">?</span>
        <strong>Need a hand?</strong>
        <p>Visit the help center for guidance.</p>
        <button>Open help center ↗</button>
      </div>
      <router-link to="/profile" class="side-profile">
        <span class="avatar mini">{{ currentUser.initials }}</span>
        <span><strong>{{ currentUser.name }}</strong><small>{{ role }} account</small></span>
        <span class="dots">···</span>
      </router-link>
    </div>
  </aside>
</template>
