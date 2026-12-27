<script setup lang="ts">
import { useRoute } from 'vue-router'
defineProps<{role:string}>(); defineEmits<{(e:'role-change',value:string):void}>()
const route=useRoute(); const titles:Record<string,string>={'/dashboard':'Overview','/academic':'Academic setup','/documents':'Document library','/upload':'Upload document','/approvals':'Approval management','/users':'User management','/profile':'Profile & settings'}
</script>
<template><header class="topbar"><div class="crumb"><span>Workspace</span><b>/</b><strong>{{titles[route.path]||'Overview'}}</strong></div><div class="top-actions"><span class="today">◷ &nbsp;Academic year 2026–27</span><button class="icon-button" aria-label="Notifications">♧<i></i></button><label class="role-switch"><span>View as</span><select :value="role" @change="$emit('role-change',($event.target as HTMLSelectElement).value)"><option>Admin</option><option>Teacher</option><option>Student</option></select></label></div></header></template>
