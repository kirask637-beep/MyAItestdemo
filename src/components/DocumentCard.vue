<script setup>
defineProps({ doc: { type: Object, required: true } })
</script>

<template>
  <article class="document-card">
    <div class="doc-head">
      <span class="file-icon" :class="doc.color">{{ doc.icon }}</span>
    </div>
    <h3>{{ doc.title }}</h3>
    <p>{{ doc.type }} <span>·</span> {{ doc.subject }}</p>
    <div class="doc-meta">
      <span>{{ doc.major }}</span>
      <span>{{ doc.year }}</span>
    </div>
    <div class="doc-footer">
      <span class="avatar tiny">{{ doc.owner.slice(0, 1) }}</span>
      <span>{{ doc.owner }}</span>
      <time>{{ doc.date }}</time>
    </div>
  </article>
</template>
