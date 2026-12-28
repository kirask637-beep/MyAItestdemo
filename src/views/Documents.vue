<script setup>
import { computed, ref } from 'vue'
import { currentRole, documents, generations, majors, studentAcademicProfile, subjects, years } from '../data.js'
import DocumentCard from '../components/DocumentCard.vue'
import SearchBar from '../components/SearchBar.vue'

const searchText = ref('')
const selectedMajor = ref('All majors')
const selectedGeneration = ref('All generations')
const selectedYear = ref('All years')
const selectedSubject = ref('All subjects')

const filteredDocuments = computed(() => {
  const result = []
  for (const item of documents.value) {
    const matchesGroup = item.major === studentAcademicProfile.value.major
      && item.generation === studentAcademicProfile.value.generation
      && item.year === studentAcademicProfile.value.year
    const matchesSearch = (item.title + item.subject + item.owner).toLowerCase().includes(searchText.value.toLowerCase())
    const matchesMajor = selectedMajor.value === 'All majors' || item.major === selectedMajor.value
    const matchesGeneration = selectedGeneration.value === 'All generations' || item.generation === selectedGeneration.value
    const matchesYear = selectedYear.value === 'All years' || item.year === selectedYear.value
    const matchesSubject = selectedSubject.value === 'All subjects' || item.subject === selectedSubject.value
    const canSeeDocument = currentRole.value !== 'Student' || matchesGroup

    if (matchesSearch && matchesMajor && matchesGeneration && matchesYear && matchesSubject && canSeeDocument) {
      result.push(item)
    }
  }
  return result
})
</script>

<template>
  <section>
    <div class="page-title-row">
      <div>
        <div class="eyebrow">RESOURCES</div>
        <h1>Document library</h1>
        <p class="subtitle">Browse and discover resources shared by your academic community.</p>
        <p v-if="currentRole === 'Student'" class="visibility-note">
          Showing resources for {{ studentAcademicProfile.major }} · {{ studentAcademicProfile.generation }} · {{ studentAcademicProfile.year }}
        </p>
      </div>
      <router-link v-if="currentRole !== 'Student'" class="button primary" to="/upload">＋ Upload document</router-link>
    </div>

    <div class="filter-panel">
      <SearchBar v-model="searchText" placeholder="Search documents, subjects, people…" />
      <select v-model="selectedMajor"><option>All majors</option><option v-for="item in majors" :key="item">{{ item }}</option></select>
      <select v-model="selectedGeneration"><option>All generations</option><option v-for="item in generations" :key="item">{{ item }}</option></select>
      <select v-model="selectedYear"><option>All years</option><option v-for="item in years" :key="item">{{ item }}</option></select>
      <select v-model="selectedSubject"><option>All subjects</option><option v-for="item in subjects" :key="item">{{ item }}</option></select>
    </div>

    <div class="results-head"><strong>{{ filteredDocuments.length }} documents</strong></div>
    <div class="document-grid library-grid">
      <DocumentCard v-for="item in filteredDocuments" :key="item.title" :doc="item" />
      <div v-if="!filteredDocuments.length" class="empty-state">No documents match your academic group and filters.</div>
    </div>
  </section>
</template>
