<script setup>
import { useRoute } from 'vue-router'

defineProps({ role: { type: String, required: true } })
defineEmits(['role-change'])
const route = useRoute()

const pageNames = {
  '/dashboard': 'Overview',
  '/documents': 'Document library',
  '/upload': 'Upload document',
  '/approvals': 'Approval management',
  '/academic': 'Academic setup',
  '/users': 'User management',
  '/profile': 'Profile and settings',
  '/assignments': 'Assignments',
}
</script>

<template>
  <header class="topbar">
    <div class="crumb">
      <span>Workspace</span>
      <b>/</b>
      <strong>{{ pageNames[route.path] || 'Overview' }}</strong>
    </div>

    <div class="top-actions">
      <span class="today">◷ &nbsp;Academic year 2026–27</span>
      <label class="role-switch">
        <span>View as</span>
        <select :value="role" @change="$emit('role-change', $event.target.value)">
          <option>Admin</option>
          <option>Teacher</option>
          <option>Student</option>
        </select>
      </label>
    </div>
  </header>
</template>
