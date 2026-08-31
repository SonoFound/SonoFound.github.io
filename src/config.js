/*
 * ============================================================
 * 论文 Project Page 唯一需要修改的文件
 * 所有页面内容（标题、作者、摘要、区块、链接、BibTeX）都在这里改
 *
 * 支持语法：
 *  - 摘要 / 文字中可用 **加粗** 强调
 *  - 文字用 \n 换行（模板字符串里直接回车即可）
 * ============================================================
 */

// ---- 占位图片（src/assets/ 下），替换成你自己的图后保持文件名即可 ----
import teaserImg from './assets/teaser-placeholder.svg'
import methodImg from './assets/method-placeholder.svg'
import resultImg1 from './assets/result-placeholder.svg'
import gallery2 from './assets/gallery-2.svg'
import gallery3 from './assets/gallery-3.svg'
import gallery4 from './assets/gallery-4.svg'

export const paper = {
  // ---------- 浏览器标签页标题 ----------
  tabTitle: 'Your Paper Title Here',

  // ---------- 页面大标题（数组每一项为一行，可自动换行） ----------
  title: ['Your Paper Title Here', 'A Short Subtitle'],

  // ---------- 会议 / 期刊 ----------
  venue: 'Conference or Journal, Year', // 例如 NeurIPS 2025

  // ---------- 作者（url 留空则不可点击） ----------
  authors: [
    { name: 'Author One', url: '' },
    { name: 'Author Two', url: '' },
    { name: 'Author Three', url: '' },
  ],
  // 每个作者对应的机构下标（对应下方 affiliations 数组）
  authorAffil: [0, 1, 0],
  affiliations: ['Institution A', 'Institution B'],

  // ---------- 顶部功能按钮（可增删，会自动排列） ----------
  // icon 传 emoji，去掉 icon 则只显示文字
  buttons: [
    { label: 'Paper', url: 'https://arxiv.org/abs/xxxx.xxxxx', icon: '📄' },
    { label: 'Code', url: 'https://github.com/yourname/yourrepo', icon: '💻' },
    { label: 'Video', url: '#', icon: '🎬' },
  ],

  // ---------- 是否显示吸顶导航栏（自动按下方 sections 生成锚点） ----------
  stickyNav: true,

  // ---------- 摘要 ----------
  abstract: {
    text:
      'Write your abstract here. Use **bold** to highlight key contributions, ' +
      'e.g. the name of your method. Briefly describe the problem you solve, ' +
      'the method you propose, and the key results.\n\n' +
      'You can start a new paragraph with a blank line.',
    keywords: ['Keyword 1', 'Keyword 2', 'Keyword 3'],
  },

  // ---------- 内容区块（按顺序渲染，可自由增删调序） ----------
  // 支持类型：
  //   figure  : 单图 + 图注 + 可选说明文字
  //   text    : 纯文字段落
  //   gallery : 多图网格（点击可放大），columns 控制每行列数
  //   table   : 结果表格（columns 表头，rows 数据行）
  //   compare : 左右图片对比滑块
  //   video   : 嵌入视频（iframe）
  sections: [
    {
      type: 'figure',
      title: 'Overview',
      image: teaserImg,
      caption: 'Replace with a caption for your teaser figure.',
      description:
        'Optionally add one or two sentences describing the figure above. ' +
        'This description also supports **bold**.',
    },
    {
      type: 'text',
      title: 'Method',
      content:
        'Describe your method here: the overall framework, key modules or ' +
        'equations, and how they are connected. Use multiple paragraphs.\n\n' +
        '**Highlight** important design choices with bold text.',
    },
    {
      type: 'figure',
      title: 'Pipeline',
      image: methodImg,
      caption: 'Replace with a caption for your method / pipeline figure.',
    },
    {
      type: 'gallery',
      title: 'Qualitative Results',
      images: [
        { src: resultImg1, caption: 'Result 1' },
        { src: gallery2, caption: 'Result 2' },
        { src: gallery3, caption: 'Result 3' },
        { src: gallery4, caption: 'Result 4' },
      ],
      columns: 2,
    },
    {
      type: 'table',
      title: 'Quantitative Results',
      columns: ['Method', 'Metric A', 'Metric B'],
      rows: [
        ['Baseline', '60.2', '81.0'],
        ['Ours', '**71.5**', '**90.3**'],
      ],
    },
    {
      type: 'compare',
      title: 'Visual Comparison',
      left: { src: resultImg1, label: 'Input' },
      right: { src: gallery2, label: 'Ours' },
    },
  ],

  // ---------- 引用 ----------
  citation: {
    label: 'BibTeX',
    bibtex: `@inproceedings{yourname2026yourtopic,
  title     = {Your Paper Title Here},
  author    = {Author One and Author Two and Author Three},
  booktitle = {Proceedings of the XXX},
  year      = {2026},
  pages     = {1--10}
}`,
  },
}
