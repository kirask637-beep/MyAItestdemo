<script setup lang="ts">
import { computed, inject, ref, type Ref } from 'vue'
import { documents, majors, generations, years, subjects, studentAcademicProfile } from '../data'
import DocumentCard from '../components/DocumentCard.vue'
import SearchBar from '../components/SearchBar.vue'
const role = inject<Ref<string>>('unidoc-role', ref('Admin'))
const query=ref(''), major=ref('All majors'), generation=ref('All generations'), year=ref('All years'), subject=ref('All subjects')
const visibleDocuments = computed(() => documents.value.filter(doc => role.value !== 'Student' || (
  doc.major === studentAcademicProfile.value.major &&
  doc.generation === studentAcademicProfile.value.generation &&
  doc.year === studentAcademicProfile.value.year
)))
const filtered = computed(() => visibleDocuments.value.filter(doc =>
  (doc.title+doc.subject+doc.owner).toLowerCase().includes(query.value.toLowerCase()) &&
  (major.value==='All majors'||doc.major===major.value) &&
  (generation.value==='All generations'||doc.generation===generation.value) &&
  (year.value==='All years'||doc.year===year.value) &&
  (subject.value==='All subjects'||doc.subject===subject.value)
))
</script>
<template><section><div class="page-title-row"><div><div class="eyebrow">RESOURCES</div><h1>Document library</h1><p class="subtitle">Browse and discover resources shared by your academic community.</p><p v-if="role==='Student'" class="visibility-note">Showing resources for {{studentAcademicProfile.major}} · {{studentAcademicProfile.generation}} · {{studentAcademicProfile.year}}</p></div><router-link v-if="role!=='Student'" class="button primary" to="/upload">＋ Upload document</router-link></div><div class="filter-panel"><SearchBar v-model="query" placeholder="Search documents, subjects, people…"/><select v-model="major"><option>All majors</option><option v-for="v in majors" :key="v">{{v}}</option></select><select v-model="generation"><option>All generations</option><option v-for="v in generations" :key="v">{{v}}</option></select><select v-model="year"><option>All years</option><option v-for="v in years" :key="v">{{v}}</option></select><select v-model="subject"><option>All subjects</option><option v-for="v in subjects" :key="v">{{v}}</option></select></div><div class="results-head"><strong>{{filtered.length}} documents</strong><span v-if="role==='Student'" class="plain-btn">Your academic group</span></div><div class="document-grid library-grid"><DocumentCard v-for="doc in filtered" :key="doc.title" :doc="doc"/><div v-if="!filtered.length" class="empty-state">No documents match your academic group and filters.</div></div></section></template>
