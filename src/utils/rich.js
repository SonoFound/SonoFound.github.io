// 轻量富文本：转义 HTML，仅支持 **加粗** 与换行
// 不用 v-html 直接渲染原始用户输入，避免注入风险
function escapeHtml(s) {
  return String(s || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function applyBold(s) {
  return escapeHtml(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
}

// 按空行分段，返回 HTML 段落数组（单换行转 <br>）
export function richParagraphs(text) {
  return String(text || '')
    .split(/\n\s*\n/)
    .map((p) => applyBold(p).replace(/\n/g, '<br>'))
    .filter((p) => p.trim() !== '')
}

// 单行内联富文本（表格单元格等）
export function richInline(text) {
  return applyBold(text)
}
