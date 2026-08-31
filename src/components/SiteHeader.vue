<template>
  <header class="site-header">
    <h1 class="paper-title">
      <span v-for="(line, i) in paper.title" :key="i" class="title-line">{{ line }}</span>
    </h1>

    <p v-if="paper.venue" class="paper-venue">{{ paper.venue }}</p>

    <p class="author-list">
      <template v-for="(author, i) in paper.authors" :key="i">
        <a
          v-if="author.url"
          class="author"
          :href="author.url"
          target="_blank"
          rel="noopener noreferrer"
        >
          {{ author.name }}<sup>{{ paper.authorAffil[i] + 1 }}</sup>
        </a>
        <span v-else class="author">
          {{ author.name }}<sup>{{ paper.authorAffil[i] + 1 }}</sup>
        </span>
        <span v-if="i < paper.authors.length - 1" class="author-sep">,</span>
      </template>
    </p>

    <p class="affiliation-list">
      <span v-for="(affil, i) in paper.affiliations" :key="i" class="affiliation">
        <sup>{{ i + 1 }}</sup>{{ affil }}
      </span>
    </p>

    <div class="btn-row">
      <a
        v-for="(btn, i) in paper.buttons"
        :key="i"
        class="btn"
        :href="btn.url"
        target="_blank"
        rel="noopener noreferrer"
      >
        <span v-if="btn.icon" class="btn-icon">{{ btn.icon }}</span>
        {{ btn.label }}
      </a>
    </div>
  </header>
</template>

<script setup>
import { paper } from '../config.js'
</script>

<style scoped>
.site-header {
  text-align: center;
  padding: 48px 0 32px;
}

.paper-title {
  font-size: 2.4rem;
  font-weight: 700;
  line-height: 1.3;
  letter-spacing: -0.01em;
  margin-bottom: 14px;
}

.title-line {
  display: block;
}

.paper-venue {
  font-size: 1.05rem;
  color: #888;
  font-weight: 500;
  margin-bottom: 28px;
}

.author-list {
  font-size: 1.05rem;
  margin-bottom: 8px;
}

.author {
  color: #111;
  text-decoration: none;
  border-bottom: 1px solid transparent;
  transition: border-color 0.15s ease;
}

a.author:hover {
  border-bottom-color: #111;
}

.author-sep {
  color: #999;
}

.affiliation-list {
  font-size: 0.9rem;
  color: #888;
}

.affiliation {
  margin: 0 8px;
}

.btn-row {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  justify-content: center;
  margin-top: 30px;
}

.btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 9px 22px;
  border-radius: 999px;
  background: #111;
  color: #fff;
  font-size: 0.95rem;
  font-weight: 500;
  text-decoration: none;
  transition: background 0.15s ease, transform 0.15s ease;
}

.btn:hover {
  background: #333;
  transform: translateY(-1px);
  text-decoration: none;
}

.btn-icon {
  font-size: 0.9rem;
}

@media (max-width: 640px) {
  .paper-title {
    font-size: 1.7rem;
  }
  .btn-row {
    gap: 8px;
  }
  .btn {
    padding: 8px 16px;
  }
}
</style>
