<script setup lang="ts">defineProps<{modelValue:string;placeholder?:string}>();defineEmits<{(e:'update:modelValue',v:string):void}>()</script>
<template><label class="search-box"><span>⌕</span><input :value="modelValue" :placeholder="placeholder||'Search…'" @input="$emit('update:modelValue',($event.target as HTMLInputElement).value)"/><kbd>⌘ K</kbd></label></template>
