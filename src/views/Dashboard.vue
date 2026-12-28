<script setup>
import { computed } from 'vue'
import { currentRole, documents, pendingDocuments, studentAcademicProfile } from '../data.js'

const shownPending = computed(() => {
  const result = []
  for (const item of pendingDocuments.value) {
    const matchesGroup = item.major === studentAcademicProfile.value.major
      && item.generation === studentAcademicProfile.value.generation
      && item.year === studentAcademicProfile.value.year
    if (currentRole.value !== 'Student' || matchesGroup) result.push(item)
  }
  return result.slice(0, 4)
})

const shownDocuments = computed(() => {
  const result = []
  for (const item of documents.value) {
    const matchesGroup = item.major === studentAcademicProfile.value.major
      && item.generation === studentAcademicProfile.value.generation
      && item.year === studentAcademicProfile.value.year
    if (currentRole.value !== 'Student' || matchesGroup) result.push(item)
  }
  return result.slice(0, 5)
})

</script>

<template>
  <section>
    <div class="welcome-row">
      <div>
        <div class="eyebrow">ACADEMIC WORKSPACE</div>
        <h1>Welcome to UniDoc</h1>
        <p class="subtitle">A clear view of document submissions and shared learning resources.</p>
      </div>
      <router-link class="button primary" to="/upload">＋ Upload document</router-link>
    </div>

    <section class="panel dashboard-section">
      <div class="panel-heading">
        <div>
          <h2>Pending documents <span class="count-label">{{ shownPending.length }}</span></h2>
          <p>Recent submissions waiting for review.</p>
        </div>
        <router-link v-if="currentRole !== 'Student'" class="text-link" to="/approvals">Go to approvals →</router-link>
      </div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>DOCUMENT</th><th>STUDENT</th><th>SUBJECT</th><th>SUBMISSION DATE</th></tr></thead>
          <tbody>
            <tr v-for="item in shownPending" :key="item.title">
              <td><strong>{{ item.title }}</strong></td>
              <td>{{ item.student }}</td>
              <td>{{ item.subject }}</td>
              <td>{{ item.date }}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div v-if="!shownPending.length" class="empty-state">No documents are waiting for review.</div>
    </section>

    <section class="panel dashboard-section recent-section">
      <div class="panel-heading">
        <div><h2>Recent documents</h2><p>Recently approved resources from across the university.</p></div>
        <router-link class="text-link" to="/documents">Browse library →</router-link>
      </div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>DOCUMENT</th><th>SUBJECT</th><th>MAJOR</th><th>GENERATION</th><th>ACADEMIC YEAR</th><th>UPLOADED BY</th><th>UPLOAD DATE</th></tr></thead>
          <tbody>
            <tr v-for="item in shownDocuments" :key="item.title">
              <td><strong>{{ item.title }}</strong></td><td>{{ item.subject }}</td><td>{{ item.major }}</td>
              <td>{{ item.generation }}</td><td>{{ item.year }}</td><td>{{ item.owner }}</td><td>{{ item.date }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  </section>
</template>
