<template>
  <section class="section">
    <h2 class="section-title">Abstract</h2>
    <div
      v-for="(para, i) in paragraphs"
      :key="i"
      class="abstract-para"
      v-html="para"
    ></div>
    <p v-if="paper.abstract.keywords && paper.abstract.keywords.length" class="keywords">
      <strong>Keywords:</strong>
      <span v-for="(kw, i) in paper.abstract.keywords" :key="i" class="keyword">{{ kw }}</span>
    </p>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import { paper } from '../config.js'
import { richParagraphs } from '../utils/rich.js'

const paragraphs = computed(() => richParagraphs(paper.abstract.text))
</script>

<style scoped>
.abstract-para {
  font-size: 1.05rem;
  line-height: 1.75;
  text-align: justify;
  margin-bottom: 14px;
}

.abstract-para :deep(strong) {
  font-weight: 700;
}

.keywords {
  margin-top: 18px;
  font-size: 0.95rem;
  color: #555;
}

.keyword {
  margin-left: 8px;
  color: #1a73e8;
}
</style>
