export const template = {
  id: "lens",
  name: "カーソルリビール",
  desc: "白黒の写真にカーソルを合わせると、その部分だけ鮮やかに浮かび上がる演出",
  bg: "#0B0B0D",
  accent: "#FFFFFF",
  text: "#FFFFFF",
  effect: "fade-in",
  effectLabel: "カーソルで色が浮かび上がる演出",
  linkStyle: "text",
  sections: [
    {
      id: "main",
      required: true,
      height: 900,
      slots: [
        { id: "title", type: "text", role: "title", center: true, fontSize: 40, fontWeight: 700, x: 40, y: 50, w: 620, h: 70, ph: "見えない、驚きを。" },
        { id: "sub", type: "text", role: "body", center: true, fontSize: 17, fontWeight: 400, color: "#B8B8B8", x: 90, y: 130, w: 520, h: 40, ph: "カーソルを画像に合わせてみてください" },
        { id: "lensImg", type: "lens", radius: 0, lensRadius: 150, x: 0, y: 190, w: 700, h: 600 },
        { id: "link", type: "link", x: 250, y: 810, w: 200, h: 40, ph: "詳しく見る" },
      ],
    },
  ],
  mobileSections: [
    {
      id: "main",
      required: true,
      height: 740,
      slots: [
        { id: "title", type: "text", role: "title", center: true, fontSize: 30, fontWeight: 700, x: 20, y: 30, w: 335, h: 100, ph: "見えない、驚きを。" },
        { id: "sub", type: "text", role: "body", center: true, fontSize: 14, fontWeight: 400, color: "#B8B8B8", x: 20, y: 140, w: 335, h: 50, ph: "指で画像をなぞってみてください" },
        { id: "lensImg", type: "lens", radius: 0, lensRadius: 90, x: 0, y: 210, w: 375, h: 420 },
        { id: "link", type: "link", x: 108, y: 660, w: 160, h: 40, ph: "詳しく見る" },
      ],
    },
  ],
};

export const sample = {
  title: "見えない、驚きを。",
  sub: "カーソルを画像に合わせてみてください",
  lensImg: { dataUrl: "https://picsum.photos/id/1015/900/700" },
  link: { label: "詳しく見る", href: "https://example.com" },
};
