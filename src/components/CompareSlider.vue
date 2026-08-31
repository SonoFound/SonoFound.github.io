<template>
  <div
    ref="wrapRef"
    class="compare"
    @pointerdown="startDrag"
    @pointermove="onMove"
    @pointerup="endDrag"
    @pointerleave="endDrag"
  >
    <img :src="left.src" class="compare-base" :alt="left.label" loading="lazy" />
    <div class="compare-overlay" :style="{ clipPath: `inset(0 0 0 ${pos}%)` }">
      <img :src="right.src" :alt="right.label" loading="lazy" />
    </div>

    <div class="compare-handle" :style="{ left: pos + '%' }">
      <span class="handle-line"></span>
      <span class="handle-dot">⇔</span>
    </div>

    <span class="compare-label label-left">{{ left.label }}</span>
    <span class="compare-label label-right">{{ right.label }}</span>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const props = defineProps({
  left: { type: Object, required: true },
  right: { type: Object, required: true },
})

const wrapRef = ref(null)
const pos = ref(50)
const dragging = ref(false)

function update(e) {
  const rect = wrapRef.value.getBoundingClientRect()
  let p = ((e.clientX - rect.left) / rect.width) * 100
  p = Math.max(0, Math.min(100, p))
  pos.value = p
}

function startDrag(e) {
  dragging.value = true
  update(e)
}

function onMove(e) {
  if (dragging.value) update(e)
}

function endDrag() {
  dragging.value = false
}
</script>

<style scoped>
.compare {
  position: relative;
  width: 100%;
  overflow: hidden;
  border-radius: 6px;
  border: 1px solid #eee;
  user-select: none;
  touch-action: none;
  cursor: ew-resize;
}

.compare img {
  display: block;
  width: 100%;
  pointer-events: none;
}

.compare-overlay {
  position: absolute;
  inset: 0;
}

.compare-overlay img {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.compare-handle {
  position: absolute;
  top: 0;
  bottom: 0;
  width: 2px;
  background: #fff;
  box-shadow: 0 0 6px rgba(0, 0, 0, 0.4);
  transform: translateX(-1px);
}

.handle-dot {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: #fff;
  color: #111;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.9rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.25);
}

.compare-label {
  position: absolute;
  top: 12px;
  padding: 3px 12px;
  border-radius: 999px;
  background: rgba(0, 0, 0, 0.55);
  color: #fff;
  font-size: 0.8rem;
  backdrop-filter: blur(4px);
}

.label-left {
  left: 12px;
}

.label-right {
  right: 12px;
}
</style>
