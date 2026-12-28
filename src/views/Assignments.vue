<script setup>
import { computed, ref } from 'vue'
import { assignments, currentRole, currentUser, generations, majors, saveData, subjects, years } from '../data.js'

const showForm = ref(false)
const title = ref('')
const major = ref('')
const generation = ref('')
const year = ref('')
const subject = ref('')
const dueDate = ref('')
const assignmentFile = ref(null)
const assignmentInput = ref(null)
const completedFiles = ref({})
const notice = ref('')
const draggingFile = ref(false)
const isStaff = computed(() => currentRole.value === 'Teacher' || currentRole.value === 'Admin')

const shownAssignments = computed(() => {
  const result = []
  for (const item of assignments.value) {
    const matchesGroup = item.major === currentUser.value.major
      && item.generation === currentUser.value.generation
      && item.year === currentUser.value.year
    if (isStaff.value || matchesGroup) result.push(item)
  }
  return result
})

function selectAssignmentFile(event) {
  assignmentFile.value = event.target.files[0] || null
}

function dropAssignmentFile(event) {
  draggingFile.value = false
  assignmentFile.value = event.dataTransfer.files[0] || null
}

function publishAssignment() {
  if (!assignmentFile.value) return

  assignments.value.unshift({
    id: Date.now(),
    title: title.value,
    major: major.value,
    generation: generation.value,
    year: year.value,
    subject: subject.value,
    dueDate: dueDate.value,
    teacher: currentUser.value.name,
    fileName: assignmentFile.value.name,
    fileText: '',
    submittedBy: [],
  })
  saveData()
  notice.value = 'Assignment published for the selected group. The file is only available until this page reloads.'
  title.value = ''
  major.value = ''
  generation.value = ''
  year.value = ''
  subject.value = ''
  dueDate.value = ''
  assignmentFile.value = null
  if (assignmentInput.value) assignmentInput.value.value = ''
  showForm.value = false
}

function downloadAssignment(item) {
  const link = document.createElement('a')
  const contents = item.fileText || 'Assignment file demo. Original uploaded files are not saved.'
  link.href = `data:text/plain;charset=utf-8,${encodeURIComponent(contents)}`
  link.download = item.fileName
  link.click()
}

function selectCompletedFile(event, assignmentId) {
  completedFiles.value[assignmentId] = event.target.files[0] || null
}

function submitWork(item) {
  const studentEmail = currentUser.value.email
  if (!completedFiles.value[item.id]) return
  if (!item.submittedBy.includes(studentEmail)) item.submittedBy.push(studentEmail)
  saveData()
  notice.value = 'Your work is marked as submitted in this browser demo.'
}
</script>

<template>
  <section>
    <div class="page-title-row">
      <div><div class="eyebrow">LEARNING</div><h1>Assignments</h1><p class="subtitle">Share assignments or submit your completed work.</p></div>
      <button v-if="isStaff" class="button primary" @click="showForm = !showForm">{{ showForm ? 'Close upload' : '＋ Upload Assignment' }}</button>
    </div>

    <form v-if="isStaff && showForm" class="panel form-panel assignment-form" @submit.prevent="publishAssignment">
      <div class="field"><label>Assignment title</label><input v-model="title" required /></div>
      <div class="field-grid">
        <div class="field"><label>Major</label><select v-model="major" required><option value="">Select major</option><option v-for="item in majors" :key="item">{{ item }}</option></select></div>
        <div class="field"><label>Generation</label><select v-model="generation" required><option value="">Select generation</option><option v-for="item in generations" :key="item">{{ item }}</option></select></div>
        <div class="field"><label>Academic year</label><select v-model="year" required><option value="">Select year</option><option v-for="item in years" :key="item">{{ item }}</option></select></div>
        <div class="field"><label>Subject</label><select v-model="subject" required><option value="">Select subject</option><option v-for="item in subjects" :key="item">{{ item }}</option></select></div>
        <div class="field"><label>Due date</label><input v-model="dueDate" type="date" required /></div>
      </div>
      <label class="drop-zone assignment-drop" :class="{ 'is-dragging': draggingFile }" @dragover.prevent="draggingFile = true" @dragleave.prevent="draggingFile = false" @drop.prevent="dropAssignmentFile">
        <input ref="assignmentInput" type="file" required @change="selectAssignmentFile" />
        <span class="upload-cloud">↑</span>
        <strong>{{ assignmentFile ? assignmentFile.name : 'Drop a file here, or choose a file' }}</strong>
        <small>This demo does not permanently save uploaded files.</small>
      </label>
      <p v-if="notice" class="notice">{{ notice }}</p>
      <div class="form-actions"><button class="button primary">Publish assignment</button></div>
    </form>

    <p v-if="notice && (!isStaff || !showForm)" class="notice">{{ notice }}</p>
    <p v-if="!isStaff" class="assignment-group-note">Your group: {{ currentUser.major }} · {{ currentUser.generation }} · {{ currentUser.year }}</p>

    <div v-if="shownAssignments.length" class="assignment-list">
      <article v-for="item in shownAssignments" :key="item.id" class="panel assignment-card">
        <div class="assignment-main"><span class="file-icon blue">▤</span><div><h2>{{ item.title }}</h2><p>{{ item.subject }} · {{ item.teacher }}</p></div></div>
        <div class="assignment-due"><small>DUE DATE</small><strong>{{ item.dueDate }}</strong></div>
        <template v-if="!isStaff">
          <span class="assignment-status" :class="{ submitted: item.submittedBy.includes(currentUser.email) }">{{ item.submittedBy.includes(currentUser.email) ? 'Submitted' : 'Not Submitted' }}</span>
          <div class="assignment-actions">
            <button class="button secondary" @click="downloadAssignment(item)">Download Assignment</button>
            <label class="button secondary work-upload"><input type="file" @change="selectCompletedFile($event, item.id)" />{{ completedFiles[item.id] ? completedFiles[item.id].name : 'Upload Completed Work' }}</label>
            <button class="button primary" :disabled="!completedFiles[item.id] || item.submittedBy.includes(currentUser.email)" @click="submitWork(item)">Submit</button>
          </div>
        </template>
        <span v-else class="assignment-students">For {{ item.major }} · {{ item.generation }} · {{ item.year }}</span>
      </article>
    </div>
    <div v-else class="empty-state">No assignments for this academic group yet.</div>
    <p class="assignment-demo-note">Assignment details and submission status are saved in this browser only. Uploaded files are not stored online.</p>
  </section>
</template>

<style scoped>
.assignment-form {
  margin-bottom: 20px;
}

.assignment-drop.is-dragging {
  border-color: var(--primary-green);
  background: var(--accent-background);
}

.assignment-group-note {
  margin: -7px 0 14px;
  color: var(--secondary-text);
  font-size: 11px;
}

.assignment-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.assignment-card {
  display: grid;
  grid-template-columns: minmax(180px, 1fr) auto auto;
  align-items: center;
  gap: 14px;
  padding: 16px;
}

.assignment-main {
  display: flex;
  align-items: center;
  gap: 11px;
  min-width: 0;
}

.assignment-main h2 {
  margin: 0 0 5px;
  color: var(--main-text);
  font: 600 13px Manrope, sans-serif;
}

.assignment-main p {
  margin: 0;
  color: var(--secondary-text);
  font-size: 10px;
}

.assignment-due small,
.assignment-due strong {
  display: block;
}

.assignment-due small {
  margin-bottom: 4px;
  color: var(--secondary-text);
  font-size: 8px;
}

.assignment-due strong {
  color: var(--main-text);
  font-size: 10px;
}

.assignment-status {
  padding: 5px 8px;
  border-radius: 10px;
  background: var(--accent-background);
  color: var(--main-text);
  font-size: 9px;
  font-weight: 600;
  white-space: nowrap;
}

.assignment-status.submitted {
  background: var(--accent-background);
  color: #26745b;
}

.assignment-actions {
  grid-column: 1 / -1;
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  padding-top: 12px;
  border-top: 1px solid var(--border-color);
}

.assignment-actions .button {
  height: 32px;
  font-size: 10px;
}

.assignment-actions .button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.work-upload {
  position: relative;
  max-width: 260px;
  overflow: hidden;
  cursor: pointer;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.work-upload input {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  opacity: 0;
  cursor: pointer;
}

.assignment-students {
  grid-column: 1 / -1;
  padding-top: 11px;
  border-top: 1px solid var(--border-color);
  color: var(--secondary-text);
  font-size: 10px;
}

.assignment-demo-note {
  margin: 12px 0 0;
  color: var(--secondary-text);
  font-size: 9px;
}

@media (max-width: 760px) {
  .assignment-card {
    grid-template-columns: 1fr auto;
    gap: 10px;
  }

  .assignment-actions {
    grid-column: 1 / -1;
  }

  .assignment-actions .button {
    padding: 0 9px;
    font-size: 9px;
  }

  .assignment-main h2 {
    font-size: 11px;
  }
}
</style>
