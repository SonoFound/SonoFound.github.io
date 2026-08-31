<template>
  <div class="page-container">
    <SiteHeader />
    <StickyNav />
    <main>
      <AbstractSection />
      <ContentSection
        v-for="(sec, i) in paper.sections"
        :key="i"
        :section="sec"
        :index="i"
      />
      <CitationSection />
    </main>
    <footer class="footer">
      <p>
        Website template freely available.
        <!-- 可替换为你自己的致谢 / 版权说明 -->
      </p>
    </footer>
    <Lightbox />
  </div>
</template>

<script setup>
import { paper } from './config.js'
import SiteHeader from './components/SiteHeader.vue'
import StickyNav from './components/StickyNav.vue'
import AbstractSection from './components/AbstractSection.vue'
import ContentSection from './components/ContentSection.vue'
import CitationSection from './components/CitationSection.vue'
import Lightbox from './components/Lightbox.vue'
</script>
