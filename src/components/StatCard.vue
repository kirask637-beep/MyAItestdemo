<script setup>
defineProps({
  label: { type: String, required: true },
  value: { type: [String, Number], required: true },
  note: { type: String, required: true },
  icon: { type: String, required: true },
  tone: { type: String, default: 'blue' },
})
</script>

<template>
  <article class="stat-card">
    <div class="stat-top">
      <span>{{ label }}</span>
      <span class="stat-icon" :class="tone">{{ icon }}</span>
    </div>
    <strong class="stat-value">{{ value }}</strong>
    <div class="stat-note"><span class="trend">↗</span> {{ note }}</div>
  </article>
</template>
