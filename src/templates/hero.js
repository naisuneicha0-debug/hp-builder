export const template = {
  id: "hero",
  name: "ミニマル・ヒーロー",
  desc: "大きな画像1枚 + タイトル + 説明文 + ボタン",
  bg: "#FFFFFF",
  accent: "#2F6F63",
  text: "#222222",
  effect: "fade-up",
  effectLabel: "下からふわっと表示",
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
    {
      id: "content",
      required: false,
      height: 410,
      slots: [
        { id: "img2", type: "image", x: 60, y: 0, w: 580, h: 260, ph: "" },
        { id: "textB", type: "text", role: "body", x: 60, y: 280, w: 580, h: 100, ph: "こだわりポイントをここに入力" },
      ],
    },
    {
      id: "gallery2",
      required: false,
      height: 260,
      slots: [
        { id: "img3", type: "image", x: 60, y: 0, w: 280, h: 220 },
        { id: "img4", type: "image", x: 360, y: 0, w: 280, h: 220 },
      ],
    },
    {
      id: "cta",
      required: false,
      height: 170,
      slots: [
        { id: "textC", type: "text", role: "title", x: 60, y: 0, w: 580, h: 50, ph: "見出しをここに入力" },
        { id: "linkC", type: "link", x: 60, y: 60, w: 220, h: 56, ph: "店舗情報を見る" },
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
    {
      id: "content",
      required: false,
      height: 370,
      slots: [
        { id: "img2", type: "image", x: 20, y: 0, w: 335, h: 220, ph: "" },
        { id: "textB", type: "text", role: "body", x: 20, y: 240, w: 335, h: 110, ph: "こだわりポイントをここに入力" },
      ],
    },
    {
      id: "gallery2",
      required: false,
      height: 490,
      slots: [
        { id: "img3", type: "image", x: 20, y: 0, w: 335, h: 220 },
        { id: "img4", type: "image", x: 20, y: 240, w: 335, h: 220 },
      ],
    },
    {
      id: "cta",
      required: false,
      height: 150,
      slots: [
        { id: "textC", type: "text", role: "title", x: 20, y: 0, w: 335, h: 50, ph: "見出しをここに入力" },
        { id: "linkC", type: "link", x: 20, y: 60, w: 335, h: 52, ph: "店舗情報を見る" },
      ],
    },
  ],
};

export const sample = {
  img1: { dataUrl: "https://picsum.photos/seed/hero1/700/380" },
  title: "◯◯ Coffee Roasters",
  body: "毎朝焙煎したての豆だけを使う、小さな街のコーヒースタンドです。",
  link: { label: "メニューを見る", href: "https://example.com/menu" },
  img2: { dataUrl: "https://picsum.photos/seed/hero2/580/260" },
  textB: "豆の仕入れから焙煎、抽出まですべて自家管理。ひとつひとつ丁寧に仕上げています。",
  img3: { dataUrl: "https://picsum.photos/seed/hero3/280/220" },
  img4: { dataUrl: "https://picsum.photos/seed/hero4/280/220" },
  textC: "今日も一杯、いかがですか?",
  linkC: { label: "店舗情報を見る", href: "https://example.com/access" },
};
