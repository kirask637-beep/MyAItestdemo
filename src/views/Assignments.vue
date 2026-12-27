<script setup lang="ts">
import { computed, inject, ref, type Ref } from 'vue'
import { assignments, generations, majors, subjects, users, years, type Assignment } from '../data'

const role = inject<Ref<string>>('unidoc-role', ref('Student'))
const currentUser = computed(() => users.value.find(user => user.role === role.value) ?? users.value[0]!)
const isStaff = computed(() => role.value === 'Teacher' || role.value === 'Admin')
const showForm = ref(false)
const title = ref('')
const major = ref('')
const generation = ref('')
const year = ref('')
const subject = ref('')
const dueDate = ref('')
const assignmentFile = ref<File | null>(null)
const completedFiles = ref<Record<number, File | null>>({})
const notice = ref('')
const dragging = ref(false)
const visibleAssignments = computed(() => assignments.value.filter(item =>
  isStaff.value || (item.major === currentUser.value.major && item.generation === currentUser.value.generation && item.year === currentUser.value.year)
))

function chooseAssignmentFile(event: Event) {
  assignmentFile.value = (event.target as HTMLInputElement).files?.[0] ?? null
}

function dropAssignmentFile(event: DragEvent) {
  dragging.value = false
  assignmentFile.value = event.dataTransfer?.files[0] ?? null
}

function publish() {
  if (!assignmentFile.value) return
  const fileUrl = URL.createObjectURL(assignmentFile.value)
  const assignment: Assignment = {
    id: Date.now(), title: title.value.trim(), major: major.value, generation: generation.value,
    year: year.value, subject: subject.value, dueDate: dueDate.value,
    teacher: currentUser.value.name, fileName: assignmentFile.value.name, fileUrl, submittedBy: [],
  }
  assignments.value.unshift(assignment)
  notice.value = 'Assignment published for the selected student group. This demo file is kept in this browser session only.'
  title.value = ''; major.value = ''; generation.value = ''; year.value = ''; subject.value = ''; dueDate.value = ''; assignmentFile.value = null
}

function download(assignment: Assignment) {
  const link = document.createElement('a')
  link.href = assignment.fileUrl
  link.download = assignment.fileName
  link.click()
}

function submitWork(assignment: Assignment) {
  if (!completedFiles.value[assignment.id]) return
  if (!assignment.submittedBy.includes(currentUser.value.email)) assignment.submittedBy.push(currentUser.value.email)
  notice.value = `Your work for “${assignment.title}” is marked as submitted in this demo.`
}
</script>

<template>
  <section>
    <div class="page-title-row">
      <div>
        <div class="eyebrow">LEARNING</div>
        <h1>Assignments</h1>
        <p class="subtitle">{{ isStaff ? 'Share an assignment with the right student group.' : 'View and submit work for your academic group.' }}</p>
      </div>
      <button v-if="isStaff" class="button primary" @click="showForm = !showForm">＋ {{ showForm ? 'Close upload' : 'Upload Assignment' }}</button>
    </div>

    <form v-if="isStaff && showForm" class="panel form-panel assignment-form" @submit.prevent="publish">
      <div class="form-section-head"><span class="step-number">01</span><div><h2>Assignment details</h2><p>Choose the academic group that should receive this assignment.</p></div></div>
      <div class="field"><label>Assignment title <b>*</b></label><input v-model="title" required placeholder="e.g. Database design exercise" /></div>
      <div class="field-grid">
        <div class="field"><label>Major <b>*</b></label><select v-model="major" required><option value="">Select a major</option><option v-for="item in majors" :key="item">{{ item }}</option></select></div>
        <div class="field"><label>Generation <b>*</b></label><select v-model="generation" required><option value="">Select generation</option><option v-for="item in generations" :key="item">{{ item }}</option></select></div>
        <div class="field"><label>Academic Year <b>*</b></label><select v-model="year" required><option value="">Select academic year</option><option v-for="item in years" :key="item">{{ item }}</option></select></div>
        <div class="field"><label>Subject <b>*</b></label><select v-model="subject" required><option value="">Select subject</option><option v-for="item in subjects" :key="item">{{ item }}</option></select></div>
        <div class="field"><label>Due date <b>*</b></label><input v-model="dueDate" required type="date" /></div>
      </div>
      <div class="form-section-head second"><span class="step-number">02</span><div><h2>Assignment file</h2><p>Demo upload only. Files are not stored online.</p></div></div>
      <label class="drop-zone assignment-drop" :class="{ 'is-dragging': dragging }" @dragover.prevent="dragging = true" @dragleave.prevent="dragging = false" @drop.prevent="dropAssignmentFile">
        <input type="file" required @change="chooseAssignmentFile" />
        <span class="upload-cloud">↑</span><strong>{{ assignmentFile?.name ?? 'Drop your assignment here, or browse' }}</strong>
        <small>{{ assignmentFile ? 'Ready to publish in this demo' : 'Choose a file from your device' }}</small>
      </label>
      <p v-if="notice" class="notice">{{ notice }}</p>
      <div class="form-actions"><button type="submit" class="button primary">Publish assignment <span>→</span></button></div>
    </form>

    <p v-if="notice && (!isStaff || !showForm)" class="notice">{{ notice }}</p>
    <div v-if="!isStaff" class="assignment-group-note">Showing assignments for <strong>{{ currentUser.major }}</strong> · {{ currentUser.generation }} · {{ currentUser.year }}</div>
    <div v-if="visibleAssignments.length" class="assignment-list">
      <article v-for="assignment in visibleAssignments" :key="assignment.id" class="panel assignment-card">
        <div class="assignment-main"><span class="file-icon blue">▤</span><div><h2>{{ assignment.title }}</h2><p>{{ assignment.subject }} <span>·</span> {{ assignment.teacher }}</p></div></div>
        <div class="assignment-due"><small>DUE DATE</small><strong>{{ new Date(`${assignment.dueDate}T00:00:00`).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' }) }}</strong></div>
        <template v-if="!isStaff">
          <span class="assignment-status" :class="{ submitted: assignment.submittedBy.includes(currentUser.email) }">{{ assignment.submittedBy.includes(currentUser.email) ? 'Submitted' : 'Not Submitted' }}</span>
          <div class="assignment-actions"><button class="button secondary" @click="download(assignment)">↓ Download Assignment</button><label class="button secondary work-upload"><input type="file" @change="completedFiles[assignment.id] = ($event.target as HTMLInputElement).files?.[0] ?? null" />{{ completedFiles[assignment.id]?.name ?? '＋ Upload Completed Work' }}</label><button class="button primary" :disabled="!completedFiles[assignment.id] || assignment.submittedBy.includes(currentUser.email)" @click="submitWork(assignment)">Submit</button></div>
        </template>
        <span v-else class="assignment-students">Published for {{ assignment.major }} · {{ assignment.generation }} · {{ assignment.year }}</span>
      </article>
    </div>
    <div v-else class="empty-state">{{ isStaff ? 'No assignments have been published for your academic group yet.' : 'There are no assignments for your academic group yet.' }}</div>
    <p class="assignment-demo-note">Assignments and selected files are demo data kept in this browser session. Reloading the page resets them.</p>
  </section>
</template>
