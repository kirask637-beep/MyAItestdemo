<script setup>
import { computed, ref } from 'vue'
import { currentUser, saveData } from '../data.js'

const saved = ref(false)
const digest = ref(true)
const updates = ref(true)
const name = computed({
  get: () => currentUser.value.name,
  set: value => {
    currentUser.value.name = value
    currentUser.value.initials = value.slice(0, 1).toUpperCase()
  },
})
const email = computed({
  get: () => currentUser.value.email,
  set: value => { currentUser.value.email = value },
})

function saveProfile() {
  saveData()
  saved.value = true
}
</script>

<template>
  <section>
    <div class="page-title-row"><div><div class="eyebrow">YOUR ACCOUNT</div><h1>Profile and settings</h1><p class="subtitle">Your account and academic information.</p></div></div>
    <div class="profile-layout">
      <div>
        <div class="panel profile-card">
          <div class="profile-banner"></div>
          <div class="profile-main">
            <div class="profile-avatar">{{ currentUser.initials }}</div>
            <div class="profile-identity"><h2>{{ currentUser.name }}</h2><p>{{ currentUser.email }}</p><span class="role-pill">{{ currentUser.role }}</span></div>
          </div>
          <div class="profile-details">
            <div><small>ROLE</small><strong>{{ currentUser.role }}</strong></div>
            <div><small>MAJOR</small><strong>{{ currentUser.major || 'Not assigned' }}</strong></div>
            <div><small>ACADEMIC YEAR</small><strong>{{ currentUser.year || 'Not assigned' }}</strong></div>
          </div>
        </div>

        <div class="panel settings-panel">
          <div class="panel-heading"><div><h2>Preferences</h2><p>These are visual demo settings.</p></div></div>
          <label class="toggle-row"><span><b>Weekly activity digest</b><small>Show a weekly activity summary.</small></span><input v-model="digest" type="checkbox" /><i></i></label>
          <label class="toggle-row"><span><b>Approval updates</b><small>Show approval updates in this demo.</small></span><input v-model="updates" type="checkbox" /><i></i></label>
        </div>
      </div>

      <form class="panel edit-profile" @submit.prevent="saveProfile">
        <div class="panel-heading"><div><h2>Personal information</h2><p>Update your name and email.</p></div></div>
        <div class="field"><label>Full name</label><input v-model="name" required /></div>
        <div class="field"><label>Email address</label><input v-model="email" type="email" required /></div>
        <div class="field"><label>Major</label><input :value="currentUser.major || 'Not assigned'" disabled /></div>
        <div class="field"><label>Generation</label><input :value="currentUser.generation || 'Not assigned'" disabled /></div>
        <div class="field"><label>Academic year</label><input :value="currentUser.year || 'Not assigned'" disabled /></div>
        <div class="form-actions"><span v-if="saved" class="saved-note">Saved in this browser.</span><button class="button primary">Save changes</button></div>
      </form>
    </div>
  </section>
</template>
