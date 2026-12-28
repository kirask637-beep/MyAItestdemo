<script setup>
import { computed, ref } from 'vue'
import { generations, majors, saveData, users, years } from '../data.js'
import DataTable from '../components/DataTable.vue'
import SearchBar from '../components/SearchBar.vue'

const searchText = ref('')
const showForm = ref(false)
const editIndex = ref(-1)
const draft = ref({})

const shownUsers = computed(() => {
  const result = []
  const search = searchText.value.toLowerCase()
  for (const user of users.value) {
    const details = `${user.name} ${user.email} ${user.role} ${user.major} ${user.generation} ${user.year}`.toLowerCase()
    if (details.includes(search)) result.push(user)
  }
  return result
})

function openForm(index) {
  editIndex.value = index
  if (index === -1) {
    draft.value = {
      name: '', email: '', role: 'Student', major: majors.value[0] || '',
      generation: generations.value[0] || '', year: years.value[0] || '',
      schoolYear: '2026–2027', initials: '', color: 'blue',
    }
  } else {
    draft.value = { ...users.value[index] }
  }
  showForm.value = true
}

function saveUser() {
  draft.value.initials = draft.value.name.slice(0, 1).toUpperCase()
  if (editIndex.value === -1) users.value.push({ ...draft.value })
  else users.value[editIndex.value] = { ...draft.value }
  saveData()
  showForm.value = false
}

function deleteUser(user) {
  const index = users.value.indexOf(user)
  users.value.splice(index, 1)
  saveData()
}
</script>

<template>
  <section>
    <div class="page-title-row">
      <div><div class="eyebrow">PEOPLE & ACCESS</div><h1>User management</h1><p class="subtitle">Manage accounts and their academic groups.</p></div>
      <button class="button primary" @click="openForm(-1)">＋ Add user</button>
    </div>

    <div class="user-stats">
      <div class="mini-stat"><span><small>Total users</small><strong>{{ users.length }}</strong></span></div>
      <div class="mini-stat"><span><small>Teachers</small><strong>{{ users.filter(user => user.role === 'Teacher').length }}</strong></span></div>
      <div class="mini-stat"><span><small>Students</small><strong>{{ users.filter(user => user.role === 'Student').length }}</strong></span></div>
    </div>

    <div class="panel user-table-panel">
      <div class="user-toolbar"><div><h2>All users</h2><p>Change a user's role or academic group.</p></div><SearchBar v-model="searchText" placeholder="Search users…" /></div>
      <DataTable :columns="['USER', 'ROLE', 'MAJOR', 'GENERATION', 'ACADEMIC YEAR', 'ACTIONS']">
        <tr v-for="user in shownUsers" :key="user.email">
          <td><strong>{{ user.name }}</strong><br /><small>{{ user.email }}</small></td>
          <td>{{ user.role }}</td><td>{{ user.major }}</td><td>{{ user.generation }}</td><td>{{ user.year }}</td>
          <td><button class="table-action" @click="openForm(users.indexOf(user))">Edit</button><button class="table-action danger-text" @click="deleteUser(user)">Delete</button></td>
        </tr>
      </DataTable>
      <div v-if="!shownUsers.length" class="empty-state">No users match your search.</div>
    </div>

    <div v-if="showForm" class="modal-backdrop" @click.self="showForm = false">
      <form class="modal" @submit.prevent="saveUser">
        <button type="button" class="modal-close" @click="showForm = false">×</button>
        <h2>{{ editIndex === -1 ? 'Add user' : 'Edit user' }}</h2>
        <p>Enter the account details and academic group.</p>
        <div class="field"><label>Full name</label><input v-model="draft.name" required /></div>
        <div class="field"><label>Email address</label><input v-model="draft.email" type="email" required /></div>
        <div class="field-grid">
          <div class="field"><label>Role</label><select v-model="draft.role"><option>Admin</option><option>Teacher</option><option>Student</option></select></div>
          <div class="field"><label>Major</label><select v-model="draft.major"><option v-for="item in majors" :key="item">{{ item }}</option></select></div>
          <div class="field"><label>Generation</label><select v-model="draft.generation"><option v-for="item in generations" :key="item">{{ item }}</option></select></div>
          <div class="field"><label>Academic year</label><select v-model="draft.year"><option v-for="item in years" :key="item">{{ item }}</option></select></div>
        </div>
        <div class="form-actions"><button type="button" class="button secondary" @click="showForm = false">Cancel</button><button class="button primary">Save user</button></div>
      </form>
    </div>
  </section>
</template>
