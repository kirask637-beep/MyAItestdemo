<script setup lang="ts">defineProps<{label:string;value:string|number;note:string;icon:string;tone:string}>()</script>
<template><article class="stat-card"><div class="stat-top"><span>{{label}}</span><span class="stat-icon" :class="tone">{{icon}}</span></div><strong class="stat-value">{{value}}</strong><div class="stat-note"><span class="trend">↗</span> {{note}}</div></article></template>
