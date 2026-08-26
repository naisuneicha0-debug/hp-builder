export const template = {
  id: "gallery",
  name: "ギャラリー3枚",
  desc: "写真3枚を並べて紹介するタイプ",
  bg: "#1C1B22",
  accent: "#3E5C76",
  text: "#F5F3EF",
  effect: "zoom-in",
  effectLabel: "ズームインで表示",
  sections: [
    {
      id: "main",
      required: true,
      height: 560,
      slots: [
        { id: "img1", type: "image", x: 40, y: 60, w: 193, h: 193 },
        { id: "img2", type: "image", x: 253, y: 60, w: 193, h: 193 },
        { id: "img3", type: "image", x: 466, y: 60, w: 193, h: 193 },
        { id: "title", type: "text", role: "title", x: 40, y: 280, w: 620, h: 44, ph: "ギャラリータイトル" },
        { id: "body", type: "text", role: "body", x: 40, y: 332, w: 620, h: 90, ph: "説明文をここに入力" },
        { id: "link", type: "link", x: 40, y: 440, w: 220, h: 52, ph: "もっと見る" },
      ],
    },
    {
      id: "content",
      required: false,
      height: 320,
      slots: [
        { id: "img4", type: "image", x: 40, y: 0, w: 300, h: 220 },
        { id: "img5", type: "image", x: 360, y: 0, w: 300, h: 220 },
        { id: "textB", type: "text", role: "body", x: 40, y: 240, w: 620, h: 60, ph: "補足文をここに入力" },
      ],
    },
    {
      id: "info",
      required: false,
      height: 110,
      slots: [{ id: "infoText", type: "text", role: "body", x: 40, y: 0, w: 620, h: 80, ph: "営業時間や住所などの情報" }],
    },
    {
      id: "cta",
      required: false,
      height: 100,
      slots: [{ id: "linkC", type: "link", x: 40, y: 0, w: 220, h: 52, ph: "全作品を見る" }],
    },
  ],
  mobileSections: [
    {
      id: "main",
      required: true,
      height: 970,
      slots: [
        { id: "img1", type: "image", x: 20, y: 20, w: 335, h: 220 },
        { id: "img2", type: "image", x: 20, y: 260, w: 335, h: 220 },
        { id: "img3", type: "image", x: 20, y: 500, w: 335, h: 220 },
        { id: "title", type: "text", role: "title", x: 20, y: 740, w: 335, h: 44, ph: "ギャラリータイトル" },
        { id: "body", type: "text", role: "body", x: 20, y: 790, w: 335, h: 90, ph: "説明文をここに入力" },
        { id: "link", type: "link", x: 20, y: 890, w: 335, h: 52, ph: "もっと見る" },
      ],
    },
    {
      id: "content",
      required: false,
      height: 560,
      slots: [
        { id: "img4", type: "image", x: 20, y: 0, w: 335, h: 220 },
        { id: "img5", type: "image", x: 20, y: 240, w: 335, h: 220 },
        { id: "textB", type: "text", role: "body", x: 20, y: 480, w: 335, h: 70, ph: "補足文をここに入力" },
      ],
    },
    {
      id: "info",
      required: false,
      height: 130,
      slots: [{ id: "infoText", type: "text", role: "body", x: 20, y: 0, w: 335, h: 100, ph: "営業時間や住所などの情報" }],
    },
    {
      id: "cta",
      required: false,
      height: 90,
      slots: [{ id: "linkC", type: "link", x: 20, y: 0, w: 335, h: 52, ph: "全作品を見る" }],
    },
  ],
};

export const sample = {
  img1: { dataUrl: "https://picsum.photos/seed/g1/193/193" },
  img2: { dataUrl: "https://picsum.photos/seed/g2/193/193" },
  img3: { dataUrl: "https://picsum.photos/seed/g3/193/193" },
  title: "今週のおすすめ作品",
  body: "手作り雑貨の新作を3点ご紹介します。",
  link: { label: "もっと見る", href: "https://example.com" },
  img4: { dataUrl: "https://picsum.photos/seed/g4/300/220" },
  img5: { dataUrl: "https://picsum.photos/seed/g5/300/220" },
  textB: "過去の作品もあわせてご覧ください。",
  infoText: "営業時間: 10:00〜19:00\n定休日: 水曜日\n住所: ◯◯県◯◯市1-2-3",
  linkC: { label: "全作品を見る", href: "https://example.com/works" },
};
