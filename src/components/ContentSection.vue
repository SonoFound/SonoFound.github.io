<template>
  <section class="section" :id="`section-${index}`">
    <h2 v-if="section.title" class="section-title">{{ section.title }}</h2>

    <!-- ===== 单图 + 说明 ===== -->
    <template v-if="section.type === 'figure'">
      <figure class="figure" @click="section.image && openLightbox(section.image, section.caption)">
        <img :src="section.image" :alt="section.caption" loading="lazy" />
        <figcaption v-if="section.caption">{{ section.caption }}</figcaption>
      </figure>
      <div
        v-for="(para, i) in descriptionParagraphs"
        :key="i"
        class="figure-desc"
        v-html="para"
      ></div>
    </template>

    <!-- ===== 纯文字 ===== -->
    <template v-else-if="section.type === 'text'">
      <div
        v-for="(para, i) in contentParagraphs"
        :key="i"
        class="text-para"
        v-html="para"
      ></div>
    </template>

    <!-- ===== 多图画廊（点击放大） ===== -->
    <template v-else-if="section.type === 'gallery'">
      <div
        class="gallery-grid"
        :style="{ gridTemplateColumns: `repeat(${section.columns || 2}, 1fr)` }"
      >
        <figure
          v-for="(img, i) in section.images"
          :key="i"
          class="figure gallery-item"
          @click="openLightbox(img.src, img.caption)"
        >
          <img :src="img.src" :alt="img.caption" loading="lazy" />
          <figcaption>{{ img.caption }}</figcaption>
        </figure>
      </div>
    </template>

    <!-- ===== 结果表格 ===== -->
    <template v-else-if="section.type === 'table'">
      <div class="table-wrap">
        <table class="result-table">
          <thead>
            <tr>
              <th v-for="(col, i) in section.columns" :key="i" v-html="richInline(col)"></th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(row, r) in section.rows" :key="r">
              <td v-for="(cell, c) in row" :key="c" v-html="richInline(cell)"></td>
            </tr>
          </tbody>
        </table>
      </div>
    </template>

    <!-- ===== 图片对比滑块 ===== -->
    <template v-else-if="section.type === 'compare'">
      <CompareSlider :left="section.left" :right="section.right" />
    </template>

    <!-- ===== 视频 ===== -->
    <template v-else-if="section.type === 'video'">
      <div class="video-wrap">
        <iframe
          :src="section.url"
          title="Paper video"
          frameborder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowfullscreen
        ></iframe>
      </div>
    </template>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import { openLightbox } from '../composables/lightbox.js'
import { richInline, richParagraphs } from '../utils/rich.js'
import CompareSlider from './CompareSlider.vue'

const props = defineProps({
  section: { type: Object, required: true },
  index: { type: Number, required: true },
})

const descriptionParagraphs = computed(() =>
  richParagraphs(props.section.description)
)
const contentParagraphs = computed(() => richParagraphs(props.section.content))
</script>

<style scoped>
.figure {
  margin: 0;
  text-align: center;
  cursor: zoom-in;
}

.figure img {
  max-width: 100%;
  border-radius: 6px;
  border: 1px solid #eee;
  transition: box-shadow 0.2s ease;
}

.figure:hover img {
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.12);
}

.figure figcaption {
  margin-top: 10px;
  font-size: 0.9rem;
  color: #888;
}

.figure-desc,
.text-para {
  margin-top: 14px;
  font-size: 1.02rem;
  line-height: 1.75;
  text-align: justify;
}

.gallery-grid {
  display: grid;
  gap: 20px;
  margin-top: 8px;
}

.gallery-item figcaption {
  font-size: 0.85rem;
}

.table-wrap {
  overflow-x: auto;
}

.result-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.95rem;
}

.result-table th,
.result-table td {
  padding: 10px 16px;
  text-align: center;
  border-bottom: 1px solid #eee;
}

.result-table thead th {
  font-weight: 600;
  background: #fafafa;
}

.result-table tbody tr:hover {
  background: #f7f9fc;
}

.result-table :deep(strong) {
  font-weight: 700;
  color: #111;
}

.video-wrap {
  position: relative;
  padding-top: 56.25%;
}

.video-wrap iframe {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  border: none;
  border-radius: 6px;
}
</style>
