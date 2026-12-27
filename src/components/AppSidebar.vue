<script setup lang="ts">
import { useRoute } from 'vue-router'
import { computed } from 'vue'
import { users } from '../data'
const props=defineProps<{role:string}>()
const route=useRoute()
const currentUser=computed(()=>users.value.find(user=>user.role===props.role)??users.value[0]!)
const items=[{label:'Overview',icon:'◫',to:'/dashboard'},{label:'Document library',icon:'▤',to:'/documents'},{label:'Assignments',icon:'✓',to:'/assignments'},{label:'Upload document',icon:'↑',to:'/upload'},{label:'Approvals',icon:'✓',to:'/approvals',admin:true},{label:'Academic setup',icon:'⌂',to:'/academic',admin:true},{label:'User management',icon:'♙',to:'/users',admin:true}]
</script>
<template><aside class="sidebar"><router-link class="brand" to="/dashboard"><span class="brand-mark">U</span><span>Uni<span>Doc</span><small>ACADEMIC PORTAL</small></span></router-link><div class="side-label">WORKSPACE</div><nav><template v-for="item in items" :key="item.to"><router-link v-if="!item.admin || role==='Admin'" :to="item.to" class="nav-link" :class="{active:route.path===item.to}"><span class="nav-icon">{{item.icon}}</span>{{item.label}}<b v-if="item.to==='/approvals'" class="nav-count">3</b></router-link></template></nav><div class="side-bottom"><div class="help-card"><span class="help-icon">?</span><strong>Need a hand?</strong><p>Visit the help center for guidance.</p><button>Open help center ↗</button></div><router-link to="/profile" class="side-profile"><span class="avatar mini">{{currentUser.initials}}</span><span><strong>{{currentUser.name}}</strong><small>{{role}} account</small></span><span class="dots">···</span></router-link></div></aside></template>
