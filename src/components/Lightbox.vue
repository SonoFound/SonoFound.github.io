<template>
  <Transition name="fade">
    <div
      v-if="lightboxState.visible"
      class="lightbox"
      @click="closeLightbox"
      @keydown.esc="closeLightbox"
      tabindex="0"
    >
      <div class="lightbox-inner" @click.stop>
        <img :src="lightboxState.src" :alt="lightboxState.caption" />
        <p v-if="lightboxState.caption" class="lightbox-caption">
          {{ lightboxState.caption }}
        </p>
        <button class="lightbox-close" @click="closeLightbox">✕</button>
      </div>
    </div>
  </Transition>
</template>

<script setup>
import { lightboxState, closeLightbox } from '../composables/lightbox.js'
</script>

<style scoped>
.lightbox {
  position: fixed;
  inset: 0;
  z-index: 9999;
  background: rgba(0, 0, 0, 0.88);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: zoom-out;
}

.lightbox-inner {
  position: relative;
  max-width: 92vw;
  max-height: 90vh;
  text-align: center;
}

.lightbox-inner img {
  max-width: 100%;
  max-height: 82vh;
  border-radius: 4px;
  cursor: default;
}

.lightbox-caption {
  color: #fff;
  font-size: 0.9rem;
  margin-top: 12px;
}

.lightbox-close {
  position: absolute;
  top: -46px;
  right: 0;
  width: 36px;
  height: 36px;
  border: none;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.15);
  color: #fff;
  font-size: 1rem;
  cursor: pointer;
}

.lightbox-close:hover {
  background: rgba(255, 255, 255, 0.3);
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
