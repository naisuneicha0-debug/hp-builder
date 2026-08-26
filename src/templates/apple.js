export const template = {
  id: "apple",
  name: "Appleスタイル",
  desc: "大胆な余白とタイポグラフィ + ゆっくりズームする演出",
  bg: "#000000",
  accent: "#2997FF",
  text: "#F5F5F7",
  effect: "apple",
  effectLabel: "ゆっくり大きく見せる演出",
  linkStyle: "text",
  sections: [
    {
      id: "main",
      required: true,
      height: 920,
      slots: [
        { id: "title", type: "text", role: "title", center: true, fontSize: 44, fontWeight: 700, x: 40, y: 64, w: 620, h: 100, ph: "新しい、体験のはじまり。" },
        { id: "sub", type: "text", role: "body", center: true, fontSize: 19, fontWeight: 400, color: "#86868B", x: 90, y: 168, w: 520, h: 60, ph: "サブキャッチコピーをここに入力" },
        { id: "img1", type: "image", radius: 0, x: 0, y: 240, w: 700, h: 560 },
        { id: "link", type: "link", x: 250, y: 822, w: 200, h: 40, ph: "詳しく見る" },
      ],
    },
    {
      id: "content",
      required: false,
      height: 730,
      slots: [
        { id: "title2", type: "text", role: "title", center: true, fontSize: 32, fontWeight: 700, x: 40, y: 0, w: 620, h: 60, ph: "さらに、詳しく。" },
        { id: "sub2", type: "text", role: "body", center: true, fontSize: 17, fontWeight: 400, color: "#86868B", x: 90, y: 70, w: 520, h: 50, ph: "サブキャッチコピーをここに入力" },
        { id: "img2", type: "image", radius: 0, x: 0, y: 140, w: 700, h: 480 },
        { id: "link2", type: "link", x: 250, y: 650, w: 200, h: 40, ph: "仕様を見る" },
      ],
    },
    {
      id: "content2",
      required: false,
      height: 730,
      slots: [
        { id: "title3", type: "text", role: "title", center: true, fontSize: 32, fontWeight: 700, x: 40, y: 0, w: 620, h: 60, ph: "性能も、妥協しない。" },
        { id: "sub3", type: "text", role: "body", center: true, fontSize: 17, fontWeight: 400, color: "#86868B", x: 90, y: 70, w: 520, h: 50, ph: "サブキャッチコピーをここに入力" },
        { id: "img3", type: "image", radius: 0, x: 0, y: 140, w: 700, h: 480 },
        { id: "link3", type: "link", x: 250, y: 650, w: 200, h: 40, ph: "購入する" },
      ],
    },
  ],
  mobileSections: [
    {
      id: "main",
      required: true,
      height: 760,
      slots: [
        { id: "title", type: "text", role: "title", center: true, fontSize: 34, fontWeight: 700, x: 20, y: 40, w: 335, h: 130, ph: "新しい、体験のはじまり。" },
        { id: "sub", type: "text", role: "body", center: true, fontSize: 16, fontWeight: 400, color: "#86868B", x: 30, y: 180, w: 315, h: 70, ph: "サブキャッチコピーをここに入力" },
        { id: "img1", type: "image", radius: 0, x: 0, y: 260, w: 375, h: 420 },
        { id: "link", type: "link", x: 108, y: 696, w: 160, h: 40, ph: "詳しく見る" },
      ],
    },
    {
      id: "content",
      required: false,
      height: 610,
      slots: [
        { id: "title2", type: "text", role: "title", center: true, fontSize: 26, fontWeight: 700, x: 20, y: 0, w: 335, h: 80, ph: "さらに、詳しく。" },
        { id: "sub2", type: "text", role: "body", center: true, fontSize: 15, fontWeight: 400, color: "#86868B", x: 30, y: 90, w: 315, h: 60, ph: "サブキャッチコピーをここに入力" },
        { id: "img2", type: "image", radius: 0, x: 0, y: 160, w: 375, h: 360 },
        { id: "link2", type: "link", x: 108, y: 540, w: 160, h: 40, ph: "仕様を見る" },
      ],
    },
    {
      id: "content2",
      required: false,
      height: 610,
      slots: [
        { id: "title3", type: "text", role: "title", center: true, fontSize: 26, fontWeight: 700, x: 20, y: 0, w: 335, h: 80, ph: "性能も、妥協しない。" },
        { id: "sub3", type: "text", role: "body", center: true, fontSize: 15, fontWeight: 400, color: "#86868B", x: 30, y: 90, w: 315, h: 60, ph: "サブキャッチコピーをここに入力" },
        { id: "img3", type: "image", radius: 0, x: 0, y: 160, w: 375, h: 360 },
        { id: "link3", type: "link", x: 108, y: 540, w: 160, h: 40, ph: "購入する" },
      ],
    },
  ],
};

export const sample = {
  img1: { dataUrl: "https://picsum.photos/seed/appleprod1/900/700" },
  title: "Air. かつてない軽さと速さ。",
  sub: "驚くほど薄く、驚くほど速い。あなたの毎日を変える一台。",
  link: { label: "詳しく見る", href: "https://example.com" },
  title2: "さらに、詳しく。",
  sub2: "細部までこだわり抜いた、新しいデザイン。",
  img2: { dataUrl: "https://picsum.photos/seed/appleprod2/900/600" },
  link2: { label: "仕様を見る", href: "https://example.com/specs" },
  title3: "性能も、妥協しない。",
  sub3: "パワフルな処理性能で、あらゆる作業をスムーズに。",
  img3: { dataUrl: "https://picsum.photos/seed/appleprod3/900/600" },
  link3: { label: "購入する", href: "https://example.com/buy" },
};
