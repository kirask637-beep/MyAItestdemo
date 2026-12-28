<script setup>
import { computed, ref } from 'vue'
import { currentUser, generations, majors, pendingDocuments, saveData, subjects, years } from '../data.js'

const title = ref('')
const description = ref('')
const major = ref('')
const generation = ref('')
const year = ref('')
const subject = ref('')
const file = ref(null)
const fileInput = ref(null)
const notice = ref('')

const accessPreview = computed(() => {
  if (!major.value || !generation.value || !year.value) {
    return 'Select a major, generation, and academic year to see who can access this document.'
  }
  return `Students in ${major.value}, ${generation.value}, and ${year.value} can see this document.`
})

function selectFile(event) {
  file.value = event.target.files[0] || null
}

function submitDocument() {
  if (!file.value) {
    notice.value = 'Choose a file to continue.'
    return
  }

  const name = currentUser.value.name
  const initials = name.slice(0, 1).toUpperCase()
  const fileType = file.value.name.split('.').pop().toUpperCase()

  pendingDocuments.value.unshift({
    title: title.value,
    description: description.value,
    major: major.value,
    generation: generation.value,
    year: year.value,
    subject: subject.value,
    type: fileType,
    date: new Date().toLocaleDateString(),
    student: name,
    initials,
    owner: name,
    color: 'blue',
    icon: '▤',
  })
  saveData()

  notice.value = 'Document submitted for approval. The selected file is only available in this browser session.'
  title.value = ''
  description.value = ''
  major.value = ''
  generation.value = ''
  year.value = ''
  subject.value = ''
  file.value = null
  if (fileInput.value) fileInput.value.value = ''
}
</script>

<template>
  <section>
    <div class="page-title-row">
      <div>
        <div class="eyebrow">CONTRIBUTE</div>
        <h1>Upload a document</h1>
        <p class="subtitle">Assign each resource to the academic group that should access it.</p>
      </div>
    </div>

    <form class="form-panel upload-form" @submit.prevent="submitDocument">
      <div class="form-section-head"><span class="step-number">01</span><div><h2>Document details</h2><p>Give students a clear title and description.</p></div></div>
      <div class="field">
        <label>Document title <b>*</b></label>
        <input v-model="title" required placeholder="e.g. Database Systems — Lecture Notes" />
      </div>
      <div class="field">
        <label>Description <b>*</b></label>
        <textarea v-model="description" required rows="4" placeholder="What does this document cover?"></textarea>
      </div>

      <div class="form-section-head second"><span class="step-number">02</span><div><h2>Academic group</h2><p>Choose who can access this document.</p></div></div>
      <div class="field-grid">
        <div class="field"><label>Major <b>*</b></label><select v-model="major" required><option value="">Select a major</option><option v-for="item in majors" :key="item">{{ item }}</option></select></div>
        <div class="field"><label>Generation <b>*</b></label><select v-model="generation" required><option value="">Select generation</option><option v-for="item in generations" :key="item">{{ item }}</option></select></div>
        <div class="field"><label>Academic year <b>*</b></label><select v-model="year" required><option value="">Select year</option><option v-for="item in years" :key="item">{{ item }}</option></select></div>
        <div class="field"><label>Subject <b>*</b></label><select v-model="subject" required><option value="">Select subject</option><option v-for="item in subjects" :key="item">{{ item }}</option></select></div>
      </div>

      <div class="access-preview">
        <div class="preview-title"><strong>Access Preview</strong></div>
        <p>{{ accessPreview }}</p>
      </div>

      <div class="form-section-head second"><span class="step-number">03</span><div><h2>Attach your file</h2><p>This frontend demo does not store files online.</p></div></div>
      <label class="drop-zone">
        <input ref="fileInput" type="file" required @change="selectFile" />
        <span class="upload-cloud">↑</span>
        <strong>{{ file ? file.name : 'Choose a document file' }}</strong>
        <small>File content is not saved after this browser session.</small>
      </label>

      <p v-if="notice" class="notice">{{ notice }}</p>
      <div class="form-actions">
        <router-link to="/documents" class="button secondary">Cancel</router-link>
        <button type="submit" class="button primary">Submit for approval →</button>
      </div>
    </form>
  </section>
</template>
