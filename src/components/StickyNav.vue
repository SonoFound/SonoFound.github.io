<template>
  <nav v-if="items.length" class="sticky-nav">
    <div class="nav-inner">
      <a
        v-for="item in items"
        :key="item.href"
        class="nav-link"
        :href="item.href"
      >
        {{ item.label }}
      </a>
    </div>
  </nav>
</template>

<script setup>
import { computed } from 'vue'
import { paper } from '../config.js'

// 从 sections 自动生成导航锚点
const items = computed(() => {
  if (!paper.stickyNav) return []
  return paper.sections
    .filter((s) => s.title)
    .map((s, i) => ({ label: s.title, href: `#section-${i}` }))
})
</script>

<style scoped>
.sticky-nav {
  position: sticky;
  top: 0;
  z-index: 100;
  background: rgba(255, 255, 255, 0.92);
  backdrop-filter: blur(8px);
  border-bottom: 1px solid #eee;
}

.nav-inner {
  max-width: 980px;
  margin: 0 auto;
  padding: 0 24px;
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 4px 28px;
}

.nav-link {
  display: block;
  padding: 14px 2px;
  font-size: 0.92rem;
  color: #555;
  text-decoration: none;
  border-bottom: 2px solid transparent;
  transition: color 0.15s ease, border-color 0.15s ease;
}

.nav-link:hover {
  color: #111;
  border-bottom-color: #111;
  text-decoration: none;
}

@media (max-width: 640px) {
  .nav-inner {
    gap: 2px 16px;
    overflow-x: auto;
    justify-content: flex-start;
  }
  .nav-link {
    padding: 12px 0;
    white-space: nowrap;
  }
}
</style>
