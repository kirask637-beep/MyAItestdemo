<script setup>
import { ref } from 'vue'
import { documents, pendingDocuments, saveData } from '../data.js'
import DataTable from '../components/DataTable.vue'

const selectedDocument = ref(null)
const reason = ref('')
const notice = ref('')

function approveDocument(index) {
  const item = pendingDocuments.value[index]
  if (!item) return

  documents.value.unshift({ ...item, date: new Date().toLocaleDateString() })
  pendingDocuments.value.splice(index, 1)
  saveData()
  notice.value = 'Document approved and added to the library for its academic group.'
}

function rejectDocument(index) {
  pendingDocuments.value.splice(index, 1)
  saveData()
  selectedDocument.value = null
  reason.value = ''
  notice.value = 'Document rejected.'
}
</script>

<template>
  <section>
    <div class="page-title-row">
      <div><div class="eyebrow">REVIEW QUEUE</div><h1>Approval management</h1><p class="subtitle">Review documents submitted by students and teachers.</p></div>
      <div class="pending-chip">{{ pendingDocuments.length }} awaiting review</div>
    </div>

    <p v-if="notice" class="notice">{{ notice }}</p>
    <div class="panel approval-panel">
      <div class="panel-heading"><div><h2>Pending submissions</h2><p>Approved documents keep their assigned academic group.</p></div></div>
      <DataTable :columns="['DOCUMENT', 'SUBMITTED BY', 'SUBJECT', 'ACADEMIC GROUP', 'SUBMISSION DATE', 'ACTIONS']">
        <tr v-for="(item, index) in pendingDocuments" :key="item.title">
          <td><strong>{{ item.title }}</strong></td><td>{{ item.student }}</td><td>{{ item.subject }}</td>
          <td>{{ item.major }} · {{ item.generation }} · {{ item.year }}</td><td>{{ item.date }}</td>
          <td><button class="table-approve" @click="approveDocument(index)">Approve</button><button class="table-reject" @click="selectedDocument = item">Reject</button></td>
        </tr>
      </DataTable>
      <div v-if="!pendingDocuments.length" class="empty-state">No pending submissions.</div>
    </div>

    <div v-if="selectedDocument" class="modal-backdrop" @click.self="selectedDocument = null">
      <div class="modal">
        <button class="modal-close" @click="selectedDocument = null">×</button>
        <h2>Reject document</h2>
        <p>{{ selectedDocument.title }}</p>
        <label>Reason for rejection</label>
        <textarea v-model="reason" rows="3" placeholder="Explain what needs to change"></textarea>
        <div class="form-actions">
          <button class="button secondary" @click="selectedDocument = null">Cancel</button>
          <button class="button reject-button" :disabled="!reason.trim()" @click="rejectDocument(pendingDocuments.indexOf(selectedDocument))">Reject</button>
        </div>
      </div>
    </div>
  </section>
</template>
