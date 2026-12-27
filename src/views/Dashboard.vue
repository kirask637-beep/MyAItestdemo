<script setup lang="ts">
import { computed, inject, ref, type Ref } from 'vue'
import { documents, pendingDocuments, studentAcademicProfile } from '../data'
const role=inject<Ref<string>>('unidoc-role',ref('Admin'))
const matchesStudentGroup=(doc:{major:string;generation:string;year:string})=>doc.major===studentAcademicProfile.value.major&&doc.generation===studentAcademicProfile.value.generation&&doc.year===studentAcademicProfile.value.year
const visiblePending = computed(() => pendingDocuments.value.filter(doc=>role.value!=='Student'||matchesStudentGroup(doc)))
const recentPending = computed(() => visiblePending.value.slice(0, 4))
const recentDocs = computed(() => documents.value.filter(doc=>role.value!=='Student'||matchesStudentGroup(doc)).slice(0, 5))
</script>
<template><section>
  <div class="welcome-row"><div><div class="eyebrow">ACADEMIC WORKSPACE</div><h1>Welcome to UniDoc</h1><p class="subtitle">A clear view of document submissions and shared learning resources.</p></div><router-link class="button primary" to="/upload">＋ Upload document</router-link></div>
  <section class="panel dashboard-section"><div class="panel-heading"><div><h2>Pending documents <span class="count-label">{{visiblePending.length}}</span></h2><p>Recent submissions waiting for review.</p></div><router-link v-if="role!=='Student'" class="text-link" to="/approvals">Go to approvals →</router-link></div>
    <div class="table-wrap"><table><thead><tr><th>DOCUMENT</th><th>STUDENT</th><th>SUBJECT</th><th>SUBMISSION DATE</th></tr></thead><tbody><tr v-for="doc in recentPending" :key="doc.title"><td><div class="table-doc"><span class="file-icon" :class="doc.color">{{doc.icon}}</span><strong>{{doc.title}}</strong></div></td><td><span class="avatar tiny">{{doc.initials}}</span>{{doc.student}}</td><td>{{doc.subject}}</td><td>{{doc.date}}</td></tr></tbody></table></div>
    <div v-if="!recentPending.length" class="empty-state">No documents are waiting for review.</div>
  </section>
  <section class="panel dashboard-section recent-section"><div class="panel-heading"><div><h2>Recent documents</h2><p>Recently approved resources from across the university.</p></div><router-link class="text-link" to="/documents">Browse library →</router-link></div>
    <div class="table-wrap"><table><thead><tr><th>DOCUMENT</th><th>SUBJECT</th><th>MAJOR</th><th>GENERATION</th><th>ACADEMIC YEAR</th><th>UPLOADED BY</th><th>UPLOAD DATE</th></tr></thead><tbody><tr v-for="doc in recentDocs" :key="doc.title"><td><div class="table-doc"><span class="file-icon" :class="doc.color">{{doc.icon}}</span><strong>{{doc.title}}</strong></div></td><td>{{doc.subject}}</td><td>{{doc.major}}</td><td>{{doc.generation}}</td><td>{{doc.year}}</td><td>{{doc.owner}}</td><td>{{doc.date}}</td></tr></tbody></table></div>
  </section>
</section></template>
