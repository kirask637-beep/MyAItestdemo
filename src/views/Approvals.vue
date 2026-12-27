<script setup lang="ts">
import { ref } from 'vue'
import { documents, pendingDocuments } from '../data'
import DataTable from '../components/DataTable.vue'
const pending=pendingDocuments, selected=ref(''), reason=ref(''), notice=ref('')
function decide(i:number,action:string){
  const item=pending.value[i]
  if(!item)return
  if(action==='Approved') documents.value.unshift({...item,owner:item.student,date:'Dec 28, 2026'})
  pending.value.splice(i,1)
  notice.value=action==='Approved'?'Document approved and added to the library for its assigned academic group.':'Document rejected with feedback.'
  selected.value='';reason.value=''
}
</script>
<template><section><div class="page-title-row"><div><div class="eyebrow">REVIEW QUEUE</div><h1>Approval management</h1><p class="subtitle">Review documents submitted by students and teachers.</p></div><div class="pending-chip"><span></span>{{pending.length}} awaiting review</div></div><div v-if="notice" class="notice">{{notice}}</div><div class="panel approval-panel"><div class="panel-heading"><div><h2>Pending submissions</h2><p>Approved documents retain their assigned academic group.</p></div><button class="plain-btn">Newest first⌄</button></div><DataTable :columns="['DOCUMENT','SUBMITTED BY','SUBJECT','ACADEMIC GROUP','SUBMISSION DATE','ACTIONS']"><tr v-for="(item,i) in pending" :key="item.title"><td><div class="table-doc"><span class="file-icon" :class="item.color">{{item.icon}}</span><strong>{{item.title}}</strong></div></td><td><span class="avatar tiny">{{item.initials}}</span>{{item.student}}</td><td>{{item.subject}}</td><td>{{item.major}} · {{item.generation}} · {{item.year}}</td><td>{{item.date}}</td><td><button class="button table-approve" @click="decide(i,'Approved')">Approve</button><button class="table-reject" @click="selected=item.title">Reject</button></td></tr></DataTable><div v-if="!pending.length" class="empty-state">You’re all caught up. No pending submissions.</div></div><div class="approval-tip"><span>ⓘ</span><p><strong>Review tip</strong> Check the document details and academic group before approving a submission.</p></div><div v-if="selected" class="modal-backdrop" @click.self="selected=''"><div class="modal"><button class="modal-close" @click="selected=''">×</button><div class="modal-symbol">!</div><h2>Reject document</h2><p>Give the student clear feedback about <strong>{{selected}}</strong>.</p><label>Reason for rejection</label><textarea v-model="reason" rows="4" placeholder="Explain what needs to be changed…"></textarea><div class="form-actions"><button class="button secondary" @click="selected=''">Cancel</button><button class="button reject-button" :disabled="!reason.trim()" @click="decide(pending.findIndex(p=>p.title===selected),'Rejected')">Reject submission</button></div></div></div></section></template>
