export const template = {
  id: "profile",
  name: "プロフィールカード",
  desc: "丸い写真 + 名前 + 自己紹介 + リンク",
  bg: "#F6F3EC",
  accent: "#6B4C6E",
  text: "#2A2A2A",
  effect: "fade-in",
  effectLabel: "ふんわりフェードイン",
  sections: [
    {
      id: "main",
      required: true,
      height: 560,
      slots: [
        { id: "img1", type: "image", shape: "circle", x: 270, y: 60, w: 160, h: 160 },
        { id: "name", type: "text", role: "title", center: true, x: 150, y: 240, w: 400, h: 48, ph: "お名前" },
        { id: "bio", type: "text", role: "body", center: true, x: 120, y: 296, w: 460, h: 110, ph: "自己紹介文" },
        { id: "link", type: "link", x: 220, y: 430, w: 260, h: 56, ph: "SNSを見る" },
      ],
    },
    {
      id: "content",
      required: false,
      height: 400,
      slots: [
        { id: "textB", type: "text", role: "title", center: true, x: 100, y: 0, w: 500, h: 40, ph: "得意なこと" },
        { id: "bodyB", type: "text", role: "body", center: true, x: 100, y: 50, w: 500, h: 120, ph: "得意なこと・実績をここに入力" },
        { id: "img2", type: "image", x: 100, y: 200, w: 230, h: 170 },
        { id: "img3", type: "image", x: 370, y: 200, w: 230, h: 170 },
      ],
    },
    {
      id: "testimonial",
      required: false,
      height: 170,
      slots: [
        { id: "quote", type: "text", role: "body", center: true, fontSize: 17, x: 100, y: 0, w: 500, h: 100, ph: "お客様の声をここに入力" },
        { id: "quoteBy", type: "text", role: "body", center: true, fontSize: 13, color: "#8A8A8A", x: 100, y: 110, w: 500, h: 30, ph: "— お客様のお名前" },
      ],
    },
    {
      id: "cta",
      required: false,
      height: 100,
      slots: [{ id: "linkC", type: "link", x: 220, y: 0, w: 260, h: 56, ph: "ポートフォリオを見る" }],
    },
  ],
  mobileSections: [
    {
      id: "main",
      required: true,
      height: 470,
      slots: [
        { id: "img1", type: "image", shape: "circle", x: 118, y: 40, w: 140, h: 140, ph: "" },
        { id: "name", type: "text", role: "title", center: true, x: 20, y: 196, w: 335, h: 44, ph: "お名前" },
        { id: "bio", type: "text", role: "body", center: true, x: 20, y: 244, w: 335, h: 120, ph: "自己紹介文" },
        { id: "link", type: "link", x: 57, y: 378, w: 261, h: 56, ph: "SNSを見る" },
      ],
    },
    {
      id: "content",
      required: false,
      height: 638,
      slots: [
        { id: "textB", type: "text", role: "title", center: true, x: 20, y: 0, w: 335, h: 40, ph: "得意なこと" },
        { id: "bodyB", type: "text", role: "body", center: true, x: 20, y: 48, w: 335, h: 130, ph: "得意なこと・実績をここに入力" },
        { id: "img2", type: "image", x: 20, y: 198, w: 335, h: 200 },
        { id: "img3", type: "image", x: 20, y: 418, w: 335, h: 200 },
      ],
    },
    {
      id: "testimonial",
      required: false,
      height: 200,
      slots: [
        { id: "quote", type: "text", role: "body", center: true, fontSize: 16, x: 20, y: 0, w: 335, h: 130, ph: "お客様の声をここに入力" },
        { id: "quoteBy", type: "text", role: "body", center: true, fontSize: 13, color: "#8A8A8A", x: 20, y: 140, w: 335, h: 30, ph: "— お客様のお名前" },
      ],
    },
    {
      id: "cta",
      required: false,
      height: 92,
      slots: [{ id: "linkC", type: "link", x: 57, y: 0, w: 261, h: 56, ph: "ポートフォリオを見る" }],
    },
  ],
};

export const sample = {
  img1: { dataUrl: "https://picsum.photos/seed/profile1/160/160" },
  name: "山田 太郎",
  bio: "フリーランスのWebデザイナー。写真と旅が好きです。",
  link: { label: "Instagramを見る", href: "https://instagram.com" },
  textB: "得意なこと",
  bodyB: "ブランディング、UI/UXデザイン、簡単なコーディングまで一貫して対応します。",
  img2: { dataUrl: "https://picsum.photos/seed/profile2/230/170" },
  img3: { dataUrl: "https://picsum.photos/seed/profile3/230/170" },
  quote: "「対応がとても丁寧で、安心してお任せできました。」",
  quoteBy: "— お客様より",
  linkC: { label: "ポートフォリオを見る", href: "https://example.com/portfolio" },
};
