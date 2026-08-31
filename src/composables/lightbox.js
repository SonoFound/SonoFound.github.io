// 全局 lightbox 状态（图片点击放大）
import { reactive } from 'vue'

export const lightboxState = reactive({
  visible: false,
  src: '',
  caption: '',
})

export function openLightbox(src, caption = '') {
  lightboxState.src = src
  lightboxState.caption = caption
  lightboxState.visible = true
}

export function closeLightbox() {
  lightboxState.visible = false
}
