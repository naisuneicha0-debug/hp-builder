export const template = {
  id: "notice",
  name: "お知らせ告知型",
  desc: "横長バナー + タイトル + 詳細 + 申込ボタン",
  bg: "#FFF8EC",
  accent: "#C98A2E",
  text: "#2A2A2A",
  effect: "slide-right",
  effectLabel: "横からスライド表示",
  sections: [
    {
      id: "main",
      required: true,
      height: 610,
      slots: [
        { id: "img1", type: "image", x: 0, y: 0, w: 700, h: 180 },
        { id: "title", type: "text", role: "title", x: 50, y: 210, w: 600, h: 50, ph: "お知らせタイトル" },
        { id: "body", type: "text", role: "body", x: 50, y: 270, w: 600, h: 220, ph: "詳細内容をここに書いてください" },
        { id: "link", type: "link", x: 470, y: 510, w: 180, h: 52, ph: "申し込む" },
      ],
    },
    {
      id: "content",
      required: false,
      height: 230,
      slots: [
        { id: "img2", type: "image", x: 50, y: 0, w: 280, h: 200 },
        { id: "textB", type: "text", role: "body", x: 350, y: 0, w: 300, h: 200, ph: "会場や持ち物などの詳細情報" },
      ],
    },
    {
      id: "note",
      required: false,
      height: 130,
      slots: [{ id: "noteText", type: "text", role: "body", x: 50, y: 0, w: 600, h: 100, ph: "注意事項をここに入力" }],
    },
    {
      id: "cta",
      required: false,
      height: 160,
      slots: [
        { id: "textC", type: "text", role: "title", x: 50, y: 0, w: 600, h: 40, ph: "見出しをここに入力" },
        { id: "linkC", type: "link", x: 50, y: 60, w: 220, h: 52, ph: "アクセス情報" },
      ],
    },
  ],
  mobileSections: [
    {
      id: "main",
      required: true,
      height: 560,
      slots: [
        { id: "img1", type: "image", x: 0, y: 0, w: 375, h: 180 },
        { id: "title", type: "text", role: "title", x: 20, y: 200, w: 335, h: 50, ph: "お知らせタイトル" },
        { id: "body", type: "text", role: "body", x: 20, y: 258, w: 335, h: 200, ph: "詳細内容をここに書いてください" },
        { id: "link", type: "link", x: 20, y: 470, w: 335, h: 52, ph: "申し込む" },
      ],
    },
    {
      id: "content",
      required: false,
      height: 370,
      slots: [
        { id: "img2", type: "image", x: 20, y: 0, w: 335, h: 200 },
        { id: "textB", type: "text", role: "body", x: 20, y: 220, w: 335, h: 130, ph: "会場や持ち物などの詳細情報" },
      ],
    },
    {
      id: "note",
      required: false,
      height: 160,
      slots: [{ id: "noteText", type: "text", role: "body", x: 20, y: 0, w: 335, h: 130, ph: "注意事項をここに入力" }],
    },
    {
      id: "cta",
      required: false,
      height: 150,
      slots: [
        { id: "textC", type: "text", role: "title", x: 20, y: 0, w: 335, h: 50, ph: "見出しをここに入力" },
        { id: "linkC", type: "link", x: 20, y: 60, w: 335, h: 52, ph: "アクセス情報" },
      ],
    },
  ],
};

export const sample = {
  img1: { dataUrl: "https://picsum.photos/seed/notice1/700/180" },
  title: "夏の特別イベント開催",
  body: "8月30日(日)、地域の皆さまと楽しむ夏祭りを開催します。ぜひご参加ください。",
  link: { label: "参加申し込み", href: "https://example.com/apply" },
  img2: { dataUrl: "https://picsum.photos/seed/notice2/280/200" },
  textB: "会場: 市民広場\n時間: 10:00〜18:00\n入場無料",
  noteText: "注意事項: 荒天の場合は中止となります。最新情報はSNSでご確認ください。",
  textC: "皆様のご参加をお待ちしております",
  linkC: { label: "アクセス情報", href: "https://example.com/access" },
};
