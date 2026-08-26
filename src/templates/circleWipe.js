// Entrance-animation template: no per-slot scroll reveal (`effect`) — instead
// `entrance` marks it as a mount/page-load animation (see lib/layout.js
// entranceCss and htmlExport.js). Content layout mirrors hero.js's main
// section (image + title + body + link).
export const template = {
  id: "circle-wipe",
  name: "サークルワイプ",
  desc: "読み込み時に円が縮み、隠れていたコンテンツが現れる入場演出",
  bg: "#120F1A",
  accent: "#8B6CFF",
  text: "#F5F3FA",
  effectLabel: "円が縮んで入場",
  effectTrigger: "load",
  entrance: { type: "circle-wipe" },
  sections: [
    {
      id: "main",
      required: true,
      height: 740,
      slots: [
        { id: "img1", type: "image", x: 0, y: 0, w: 700, h: 380 },
        { id: "title", type: "text", role: "title", x: 60, y: 410, w: 580, h: 56, ph: "サイトタイトルを入力" },
        { id: "body", type: "text", role: "body", x: 60, y: 478, w: 580, h: 130, ph: "説明文をここに入力してください" },
        { id: "link", type: "link", x: 60, y: 626, w: 220, h: 56, ph: "詳しく見る" },
      ],
    },
  ],
  mobileSections: [
    {
      id: "main",
      required: true,
      height: 560,
      slots: [
        { id: "img1", type: "image", x: 0, y: 0, w: 375, h: 220 },
        { id: "title", type: "text", role: "title", x: 20, y: 240, w: 335, h: 70, ph: "サイトタイトルを入力" },
        { id: "body", type: "text", role: "body", x: 20, y: 318, w: 335, h: 140, ph: "説明文をここに入力してください" },
        { id: "link", type: "link", x: 20, y: 470, w: 335, h: 56, ph: "詳しく見る" },
      ],
    },
  ],
};

export const sample = {
  img1: { dataUrl: "https://picsum.photos/seed/circlewipe1/700/380" },
  title: "扉が開く、新しい体験。",
  body: "円が中心から縮んでいき、隠れていたページが現れます。第一印象を大切にしたいサイトに。",
  link: { label: "詳しく見る", href: "https://example.com" },
};
