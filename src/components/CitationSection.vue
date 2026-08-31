<template>
  <section class="section">
    <h2 class="section-title">{{ paper.citation.label || 'BibTeX' }}</h2>
    <div class="bibtex-block">
      <button class="copy-btn" @click="copyBibtex">
        {{ copied ? 'Copied!' : 'Copy' }}
      </button>
      <pre>{{ paper.citation.bibtex }}</pre>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import { paper } from '../config.js'

const copied = ref(false)

async function copyBibtex() {
  try {
    await navigator.clipboard.writeText(paper.citation.bibtex)
  } catch (e) {
    // 兼容非安全上下文（如 http 本地预览）的降级方案
    const ta = document.createElement('textarea')
    ta.value = paper.citation.bibtex
    document.body.appendChild(ta)
    ta.select()
    document.execCommand('copy')
    document.body.removeChild(ta)
  }
  copied.value = true
  setTimeout(() => (copied.value = false), 2000)
}
</script>

<style scoped>
.bibtex-block {
  position: relative;
  background: #fafafa;
  border: 1px solid #eee;
  border-radius: 8px;
  padding: 18px 18px 14px;
}

.bibtex-block pre {
  margin: 0;
  font-family: "SFMono-Regular", Consolas, "Liberation Mono", Menlo, monospace;
  font-size: 0.85rem;
  line-height: 1.6;
  white-space: pre-wrap;
  word-break: break-all;
  color: #333;
}

.copy-btn {
  position: absolute;
  top: 12px;
  right: 12px;
  padding: 5px 14px;
  font-size: 0.8rem;
  border: 1px solid #ddd;
  border-radius: 999px;
  background: #fff;
  color: #555;
  cursor: pointer;
  transition: all 0.15s ease;
}

.copy-btn:hover {
  color: #111;
  border-color: #111;
}
</style>
