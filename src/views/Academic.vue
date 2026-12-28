<script setup>
import { computed, ref } from 'vue'
import { generations, majors, saveData, subjects, years } from '../data.js'
import DataTable from '../components/DataTable.vue'

const activeList = ref('Majors')
const newName = ref('')
const notice = ref('')
const lists = { Majors: majors, Generations: generations, 'Academic years': years, Subjects: subjects }
const currentList = computed(() => lists[activeList.value].value)

function addItem() {
  const name = newName.value.trim()
  if (!name) return
  currentList.value.push(name)
  newName.value = ''
  saveData()
  notice.value = 'Added to this demo.'
}

function removeItem(index) {
  currentList.value.splice(index, 1)
  saveData()
}
</script>

<template>
  <section>
    <div class="page-title-row">
      <div><div class="eyebrow">ADMINISTRATION</div><h1>Academic setup</h1><p class="subtitle">Manage the academic options used in UniDoc.</p></div>
    </div>

    <div class="panel academic-panel">
      <div class="tabs">
        <button v-for="(list, name) in lists" :key="name" :class="{ selected: activeList === name }" @click="activeList = name; notice = ''">{{ name }} <span>{{ list.value.length }}</span></button>
      </div>
      <div class="academic-toolbar"><div><h2>{{ activeList }}</h2><p>These names are used in document and user forms.</p></div></div>
      <div class="inline-add">
        <input v-model="newName" :placeholder="`Add a ${activeList.toLowerCase().replace(/s$/, '')}`" @keyup.enter="addItem" />
        <button class="button secondary" @click="addItem">Add</button>
      </div>
      <p v-if="notice" class="notice">{{ notice }}</p>
      <DataTable :columns="['NAME', 'ACTIONS']">
        <tr v-for="(name, index) in currentList" :key="name">
          <td><strong>{{ name }}</strong></td>
          <td><button class="table-action danger-text" @click="removeItem(index)">Remove</button></td>
        </tr>
      </DataTable>
      <div v-if="!currentList.length" class="empty-state">No {{ activeList.toLowerCase() }} have been added.</div>
    </div>
  </section>
</template>
