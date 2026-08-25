import { useState, useRef, useEffect } from "react";
import { Image as ImageIcon, Link2, Download, Code2, X, ArrowLeft, Check, Eye, Sparkles } from "lucide-react";

const CW = 700;
const MW = 375;

const REVEAL_VARIANTS = {
  "fade-up": "opacity:0;transform:translateY(28px);",
  "fade-in": "opacity:0;transform:none;",
  "zoom-in": "opacity:0;transform:scale(0.85);",
  "slide-right": "opacity:0;transform:translateX(-32px);",
  apple: "opacity:0;transform:scale(1.04);",
};

const REVEAL_TIMING = {
  "fade-up": ".6s ease",
  "fade-in": ".8s ease",
  "zoom-in": ".6s ease",
  "slide-right": ".6s ease",
  apple: "1.1s cubic-bezier(0.16,1,0.3,1)",
};

function revealCss(effect) {
  const timing = REVEAL_TIMING[effect] || ".6s ease";
  return `[data-reveal]{transition:opacity ${timing}, transform ${timing};${REVEAL_VARIANTS[effect] || REVEAL_VARIANTS["fade-up"]}}
[data-reveal].is-visible{opacity:1 !important;transform:none !important;}`;
}

function textStyle(slot, template) {
  return {
    fontSize: slot.fontSize ?? (slot.role === "title" ? 26 : 15),
    fontWeight: slot.fontWeight ?? (slot.role === "title" ? 700 : 400),
    color: slot.color || template.text,
  };
}

function imgRadius(slot) {
  if (slot.shape === "circle") return "50%";
  return (slot.radius != null ? slot.radius : 6) + "px";
}

function sectionHasContent(section, getSlotValue) {
  return section.slots.some((s) => {
    const v = getSlotValue(s.id);
    if (s.type === "image" || s.type === "lens") return !!v?.dataUrl;
    if (s.type === "link") return !!v?.href;
    return !!v;
  });
}

// Stacks sections top-to-bottom and returns a flat slot list with resolved y
// positions plus the total height. With onlyActive=true, optional sections
// that have no content anywhere in them are skipped entirely — so the page
// naturally grows or shrinks with how much has actually been filled in.
function flattenSections(sections, getSlotValue, onlyActive, gap = 0) {
  const active = sections.filter((sec) => !onlyActive || sec.required || sectionHasContent(sec, getSlotValue));
  let offset = 0;
  const slots = [];
  active.forEach((sec, i) => {
    for (const s of sec.slots) slots.push({ ...s, y: offset + s.y });
    offset += sec.height;
    if (i < active.length - 1) offset += gap;
  });
  return { slots, height: offset };
}

const SAMPLE_DATA = {
  hero: {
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
  },
  profile: {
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
  },
  gallery: {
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
  },
  notice: {
    img1: { dataUrl: "https://picsum.photos/seed/notice1/700/180" },
    title: "夏の特別イベント開催",
    body: "8月30日(日)、地域の皆さまと楽しむ夏祭りを開催します。ぜひご参加ください。",
    link: { label: "参加申し込み", href: "https://example.com/apply" },
    img2: { dataUrl: "https://picsum.photos/seed/notice2/280/200" },
    textB: "会場: 市民広場\n時間: 10:00〜18:00\n入場無料",
    noteText: "注意事項: 荒天の場合は中止となります。最新情報はSNSでご確認ください。",
    textC: "皆様のご参加をお待ちしております",
    linkC: { label: "アクセス情報", href: "https://example.com/access" },
  },
  apple: {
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
  },
  lens: {
    title: "見えない、驚きを。",
    sub: "カーソルを画像に合わせてみてください",
    lensImg: { dataUrl: "https://picsum.photos/id/1015/900/700" },
    link: { label: "詳しく見る", href: "https://example.com" },
  },
};

const TEMPLATES = [
  {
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
  },
  {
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
  },
  {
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
  },
  {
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
  },
  {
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
  },
  {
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
  },
];

function escapeHtml(s = "") {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function StaticSlotPreview({ slot, template, sample }) {
  const { accent, text } = template;
  const style = { position: "absolute", left: slot.x, top: slot.y, width: slot.w, height: slot.h };
  const v = sample?.[slot.id];
  if (slot.type === "image" || slot.type === "lens") {
    if (v?.dataUrl) {
      return (
        <div style={{ ...style, position: "absolute", overflow: "hidden", borderRadius: imgRadius(slot) }}>
          <img
            src={v.dataUrl}
            alt=""
            style={{ width: "100%", height: "100%", objectFit: "cover", filter: slot.type === "lens" ? "grayscale(1) contrast(1.05)" : "none" }}
          />
          {slot.type === "lens" && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-7 h-7 rounded-full border-2 border-white/80" style={{ boxShadow: "0 0 0 999px rgba(0,0,0,0.15)" }} />
            </div>
          )}
        </div>
      );
    }
    return (
      <div style={{ ...style, background: "#00000014", borderRadius: imgRadius(slot) }} className="flex items-center justify-center">
        <ImageIcon size={Math.min(slot.w, slot.h) * 0.3} color={accent} />
      </div>
    );
  }
  if (slot.type === "link") {
    if (template.linkStyle === "text") {
      return (
        <div style={{ ...style, display: "flex", alignItems: "center", justifyContent: "center", color: accent, fontWeight: 600, fontSize: 15 }}>
          {v?.label ? `${v.label} →` : ""}
        </div>
      );
    }
    return (
      <div style={{ ...style, background: accent, borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 600, fontSize: 15 }}>
        {v?.label || ""}
      </div>
    );
  }
  const ts = textStyle(slot, template);
  if (v) {
    return (
      <div style={{ ...style, color: ts.color, textAlign: slot.center ? "center" : "left", fontSize: ts.fontSize, fontWeight: ts.fontWeight, lineHeight: 1.4, whiteSpace: "pre-wrap" }}>
        {v}
      </div>
    );
  }
  return (
    <div style={{ ...style, display: "flex", flexDirection: "column", gap: 6, alignItems: slot.center ? "center" : "flex-start" }}>
      <div style={{ height: slot.role === "title" ? 10 : 6, width: "70%", background: text, opacity: 0.5, borderRadius: 3 }} />
      <div style={{ height: 6, width: "90%", background: text, opacity: 0.25, borderRadius: 3 }} />
      <div style={{ height: 6, width: "60%", background: text, opacity: 0.25, borderRadius: 3 }} />
    </div>
  );
}

function TemplateCard({ tpl, onPick }) {
  const scale = 180 / CW;
  const sample = SAMPLE_DATA[tpl.id];
  const sampleGet = (id) => sample?.[id];
  const { slots: flatSlots, height: flatHeight } = flattenSections(tpl.sections, sampleGet, true);
  return (
    <button
      onClick={() => onPick(tpl.id)}
      className="text-left rounded-lg overflow-hidden border border-black/10 hover:shadow-lg transition-shadow bg-white"
    >
      <div style={{ width: 180, height: flatHeight * scale, overflow: "hidden", position: "relative", background: tpl.bg }}>
        <div style={{ width: CW, height: flatHeight, transform: `scale(${scale})`, transformOrigin: "top left", position: "relative" }}>
          {flatSlots.map((s) => (
            <StaticSlotPreview key={s.id} slot={s} template={tpl} sample={sample} />
          ))}
        </div>
      </div>
      <div className="p-3">
        <div className="text-sm font-semibold text-gray-900">{tpl.name}</div>
        <div className="text-xs text-gray-500 mt-1">{tpl.desc}</div>
        <div className="inline-flex items-center gap-1 mt-2 text-[11px] px-2 py-0.5 rounded-full" style={{ background: `${tpl.accent}1A`, color: tpl.accent }}>
          <Sparkles size={11} />
          スクロールで{tpl.effectLabel}
        </div>
      </div>
    </button>
  );
}

function ImageSlot({ slot, value, onChange, accent }) {
  const inputRef = useRef(null);
  const [linkOpen, setLinkOpen] = useState(false);
  const rect = { left: slot.x, top: slot.y, width: slot.w, height: slot.h };
  const href = value?.href || "";
  const handleFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => onChange({ ...(value || {}), dataUrl: reader.result, name: file.name });
    reader.readAsDataURL(file);
  };
  return (
    <div className="absolute group" style={rect}>
      <input ref={inputRef} type="file" accept="image/*" onChange={handleFile} className="hidden" />
      {value?.dataUrl ? (
        <div className="relative w-full h-full">
          <img
            src={value.dataUrl}
            alt=""
            className="w-full h-full object-cover"
            style={{ borderRadius: imgRadius(slot) }}
          />
          <button
            onClick={() => inputRef.current.click()}
            className="absolute inset-0 opacity-0 group-hover:opacity-100 flex items-center justify-center text-white text-sm transition-opacity"
            style={{ background: "rgba(0,0,0,0.45)", borderRadius: imgRadius(slot) }}
          >
            画像を変更
          </button>
        </div>
      ) : (
        <button
          onClick={() => inputRef.current.click()}
          className="w-full h-full flex flex-col items-center justify-center gap-2 border-2 border-dashed"
          style={{ borderColor: accent, color: accent, borderRadius: imgRadius(slot) }}
        >
          <ImageIcon size={22} />
          <span className="text-xs">画像を選択</span>
        </button>
      )}

      <button
        onClick={(e) => {
          e.stopPropagation();
          setLinkOpen((o) => !o);
        }}
        title="タップ時のリンク先(任意)"
        className="absolute top-1 right-1 w-6 h-6 rounded-full flex items-center justify-center z-10"
        style={{ background: href ? accent : "rgba(0,0,0,0.45)", color: "#fff" }}
      >
        <Link2 size={12} />
      </button>

      {linkOpen && (
        <div
          onClick={(e) => e.stopPropagation()}
          className="absolute top-8 right-1 z-20 bg-white rounded shadow-lg p-2 w-44"
        >
          <div className="text-[10px] text-gray-500 mb-1">タップ時のリンク先(任意)</div>
          <input
            value={href}
            onChange={(e) => onChange({ ...(value || {}), href: e.target.value })}
            placeholder="https://..."
            className="w-full text-xs border rounded px-1.5 py-1 outline-none text-gray-800"
          />
        </div>
      )}
    </div>
  );
}

function TextSlot({ slot, value, onChange, template }) {
  const rect = { left: slot.x, top: slot.y, width: slot.w, height: slot.h };
  const ts = textStyle(slot, template);
  const common = {
    value: value || "",
    onChange: (e) => onChange(e.target.value),
    placeholder: slot.ph,
    className: "w-full h-full bg-transparent outline-none resize-none",
    style: {
      color: ts.color,
      textAlign: slot.center ? "center" : "left",
      fontSize: ts.fontSize,
      fontWeight: ts.fontWeight,
      lineHeight: 1.4,
    },
  };
  return (
    <div className="absolute" style={rect}>
      {slot.role === "title" ? <input {...common} /> : <textarea {...common} />}
    </div>
  );
}

function LinkSlot({ slot, value, onChange, accent, linkStyle }) {
  const rect = { left: slot.x, top: slot.y, width: slot.w, height: slot.h };
  const v = value || { label: "", href: "" };
  const isText = linkStyle === "text";
  return (
    <div className="absolute flex flex-col rounded overflow-hidden" style={rect}>
      <input
        value={v.label}
        onChange={(e) => onChange({ ...v, label: e.target.value })}
        placeholder={slot.ph}
        className="flex-1 text-center font-medium outline-none px-2"
        style={isText ? { background: "transparent", color: accent, border: `1px dashed ${accent}66` } : { background: accent, color: "#fff" }}
      />
      <input
        value={v.href}
        onChange={(e) => onChange({ ...v, href: e.target.value })}
        placeholder="https://リンク先URL"
        className="text-[11px] px-2 py-1 outline-none font-mono"
        style={{ background: "#00000010", color: "#333" }}
      />
    </div>
  );
}

// Cursor-follow "lens" reveal: a grayscale image with a full-color copy
// clipped to a circle that tracks the pointer, so color only shows through
// where the cursor is. Auto-sweeps once on mount so the effect is visible
// even before the person interacts (and on touch devices).
function LensLayer({ src, radius = 130 }) {
  const wrapRef = useRef(null);
  const colorRef = useRef(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const colorImg = colorRef.current;
    if (!wrap || !colorImg) return;
    let interacted = false;
    let raf;

    const setPos = (x, y) => {
      colorImg.style.clipPath = `circle(${radius}px at ${x}px ${y}px)`;
    };
    const fromEvent = (e) => {
      const rect = wrap.getBoundingClientRect();
      const point = e.touches ? e.touches[0] : e;
      setPos(point.clientX - rect.left, point.clientY - rect.top);
    };
    const onDown = () => {
      interacted = true;
    };
    const onLeave = () => setPos(-9999, -9999);

    wrap.addEventListener("mousemove", fromEvent);
    wrap.addEventListener("touchmove", fromEvent, { passive: true });
    wrap.addEventListener("mouseleave", onLeave);
    wrap.addEventListener("pointerdown", onDown);

    const t0 = Date.now();
    const sweep = () => {
      if (interacted) return;
      const elapsed = (Date.now() - t0) / 1000;
      if (elapsed > 4) {
        onLeave();
        return;
      }
      const rect = wrap.getBoundingClientRect();
      const cx = (Math.sin(elapsed * 1.3) * 0.5 + 0.5) * rect.width;
      setPos(cx, rect.height * 0.5);
      raf = requestAnimationFrame(sweep);
    };
    raf = requestAnimationFrame(sweep);

    return () => {
      cancelAnimationFrame(raf);
      wrap.removeEventListener("mousemove", fromEvent);
      wrap.removeEventListener("touchmove", fromEvent);
      wrap.removeEventListener("mouseleave", onLeave);
      wrap.removeEventListener("pointerdown", onDown);
    };
  }, [src, radius]);

  return (
    <div ref={wrapRef} style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
      <img
        src={src}
        alt=""
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", filter: "grayscale(1) contrast(1.05)" }}
      />
      <img
        ref={colorRef}
        src={src}
        alt=""
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", clipPath: `circle(${radius}px at -9999px -9999px)` }}
      />
    </div>
  );
}

function ScrollPreview({ template, getSlotValue }) {
  const containerRef = useRef(null);
  const [mode, setMode] = useState("desktop");
  const PREVIEW_GAP = 160;
  const flat = flattenSections(mode === "desktop" ? template.sections : template.mobileSections, getSlotValue, false, PREVIEW_GAP);
  const slots = flat.slots;
  const stageW = mode === "desktop" ? CW : MW;
  const stageH = flat.height;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const els = container.querySelectorAll("[data-reveal]");
    els.forEach((el) => el.classList.remove("is-visible"));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { root: container, threshold: 0.2 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [template.id, mode]);

  return (
    <>
      <style>{revealCss(template.effect)}</style>
      <div className="flex justify-center gap-2 mb-3">
        <button
          onClick={() => setMode("desktop")}
          className="text-xs px-3 py-1 rounded-full"
          style={{ background: mode === "desktop" ? template.accent : "#eee", color: mode === "desktop" ? "#fff" : "#555" }}
        >
          PC表示
        </button>
        <button
          onClick={() => setMode("mobile")}
          className="text-xs px-3 py-1 rounded-full"
          style={{ background: mode === "mobile" ? template.accent : "#eee", color: mode === "mobile" ? "#fff" : "#555" }}
        >
          スマホ表示
        </button>
      </div>
      <div
        ref={containerRef}
        className="overflow-y-auto rounded"
        style={{ height: 480, width: "100%", maxWidth: stageW, background: "#ddd", margin: "0 auto" }}
      >
        <div className="relative" style={{ width: stageW, height: stageH, background: template.bg }}>
          {slots.map((s, idx) => {
            const v = getSlotValue(s.id);
            const style = { position: "absolute", left: s.x, top: s.y, width: s.w, height: s.h, transitionDelay: `${idx * 90}ms` };
            if (s.type === "image") {
              const radius = imgRadius(s);
              const img = v?.dataUrl ? (
                <img src={v.dataUrl} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: radius, display: "block" }} />
              ) : (
                <div style={{ width: "100%", height: "100%", background: "#eee", borderRadius: radius }} />
              );
              return (
                <div key={s.id} data-reveal={template.effect} style={style}>
                  {img}
                </div>
              );
            }
            if (s.type === "lens") {
              return (
                <div key={s.id} data-reveal={template.effect} style={{ ...style, borderRadius: imgRadius(s), overflow: "hidden" }}>
                  {v?.dataUrl ? (
                    <LensLayer src={v.dataUrl} radius={s.lensRadius || 130} />
                  ) : (
                    <div style={{ width: "100%", height: "100%", background: "#333" }} />
                  )}
                </div>
              );
            }
            if (s.type === "link") {
              if (template.linkStyle === "text") {
                return (
                  <div
                    key={s.id}
                    data-reveal={template.effect}
                    style={{ ...style, display: "flex", alignItems: "center", justifyContent: "center", color: template.accent, fontWeight: 600, fontSize: 17 }}
                  >
                    {(v?.label || s.ph) + " →"}
                  </div>
                );
              }
              return (
                <div
                  key={s.id}
                  data-reveal={template.effect}
                  style={{ ...style, display: "flex", alignItems: "center", justifyContent: "center", background: template.accent, color: "#fff", fontWeight: 600, borderRadius: 6 }}
                >
                  {v?.label || s.ph}
                </div>
              );
            }
            const ts = textStyle(s, template);
            return (
              <div
                key={s.id}
                data-reveal={template.effect}
                style={{ ...style, fontSize: ts.fontSize, fontWeight: ts.fontWeight, color: ts.color, textAlign: s.center ? "center" : "left", whiteSpace: "pre-wrap", lineHeight: 1.4 }}
              >
                {v || s.ph}
              </div>
            );
          })}
        </div>
      </div>
      <div className="text-xs text-gray-500 mt-2 text-center">枠の中を下にスクロールすると表示されます</div>
      <div className="text-[11px] text-gray-400 mt-1 text-center">※ 書き出したHTMLは、実際に入力した分だけの長さになります</div>
    </>
  );
}

export default function TemplateBuilder() {
  const [view, setView] = useState("gallery");
  const [templateId, setTemplateId] = useState(null);
  const [values, setValues] = useState({});
  const [showCode, setShowCode] = useState(false);
  const [showPreview, setShowPreview] = useState(false);

  const template = TEMPLATES.find((t) => t.id === templateId);

  const setSlotValue = (slotId, v) => {
    setValues((prev) => ({ ...prev, [`${templateId}:${slotId}`]: v }));
  };
  const getSlotValue = (slotId) => values[`${templateId}:${slotId}`];

  const editFlat = template ? flattenSections(template.sections, getSlotValue, false) : { slots: [], height: 0 };

  const fillSample = () => {
    const sample = SAMPLE_DATA[templateId];
    if (!sample) return;
    setValues((prev) => {
      const next = { ...prev };
      Object.entries(sample).forEach(([slotId, v]) => {
        next[`${templateId}:${slotId}`] = v;
      });
      return next;
    });
  };

  const filledCount = template
    ? editFlat.slots.filter((s) => {
        const v = getSlotValue(s.id);
        if (s.type === "image" || s.type === "lens") return !!v?.dataUrl;
        if (s.type === "link") return !!v?.href;
        return !!v;
      }).length
    : 0;

  const renderSlotsHtml = (slots) =>
    slots
      .map((s, idx) => {
        const pos = `position:absolute;left:${s.x}px;top:${s.y}px;width:${s.w}px;height:${s.h}px;transition-delay:${idx * 90}ms;`;
        const reveal = ` data-reveal="${template.effect}"`;
        const v = getSlotValue(s.id);
        if (s.type === "lens") {
          const src = v?.dataUrl;
          const radius = imgRadius(s);
          const r = s.lensRadius || 130;
          if (!src) return `  <div style="${pos}background:#333;border-radius:${radius};"${reveal}></div>`;
          return `  <div style="${pos}border-radius:${radius};overflow:hidden;"${reveal} data-lens data-lens-radius="${r}">
    <img src="${src}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;filter:grayscale(1) contrast(1.05);" />
    <img class="lens-color" src="${src}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;clip-path:circle(${r}px at -9999px -9999px);" />
  </div>`;
        }
        if (s.type === "image") {
          const src = v?.dataUrl;
          const radius = imgRadius(s);
          const imgInner = src
            ? `<img src="${src}" style="width:100%;height:100%;object-fit:cover;border-radius:${radius};display:block;" />`
            : `<div style="width:100%;height:100%;background:#eee;border-radius:${radius};"></div>`;
          if (v?.href) {
            return `  <a href="${escapeHtml(v.href)}" style="${pos}display:block;"${reveal}>${imgInner}</a>`;
          }
          return src
            ? `  <img src="${src}" style="${pos}object-fit:cover;border-radius:${radius};"${reveal} />`
            : `  <div style="${pos}background:#eee;border-radius:${radius};"${reveal}></div>`;
        }
        if (s.type === "link") {
          const label = escapeHtml(v?.label || s.ph);
          const href = escapeHtml(v?.href || "#");
          if (template.linkStyle === "text") {
            return `  <a href="${href}" style="${pos}display:flex;align-items:center;justify-content:center;color:${template.accent};text-decoration:none;font-family:system-ui,sans-serif;font-weight:600;font-size:17px;"${reveal}>${label} →</a>`;
          }
          return `  <a href="${href}" style="${pos}display:flex;align-items:center;justify-content:center;background:${template.accent};color:#fff;text-decoration:none;font-family:system-ui,sans-serif;font-weight:600;border-radius:6px;"${reveal}>${label}</a>`;
        }
        const ts = textStyle(s, template);
        const text = escapeHtml(v || s.ph);
        return `  <div style="${pos}font-family:system-ui,sans-serif;font-size:${ts.fontSize}px;font-weight:${ts.fontWeight};color:${ts.color};text-align:${s.center ? "center" : "left"};white-space:pre-wrap;line-height:1.4;"${reveal}>${text}</div>`;
      })
      .join("\n");


  const buildHtml = () => {
    const flatDesktop = flattenSections(template.sections, getSlotValue, true);
    const flatMobile = flattenSections(template.mobileSections, getSlotValue, true);
    const innerDesktop = renderSlotsHtml(flatDesktop.slots);
    const innerMobile = renderSlotsHtml(flatMobile.slots);
    const BREAKPOINT = 640;
    return `<!DOCTYPE html>
<html lang="ja">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>マイページ</title>
<style>${revealCss(template.effect)}
html,body{margin:0;padding:0;background:#eee;}
.stage-outer{position:relative;width:100%;overflow:hidden;}
.stage{position:absolute;top:0;left:0;transform-origin:top left;background:${template.bg};}
#wrap-desktop{display:block;}
#wrap-mobile{display:none;}
@media (max-width:${BREAKPOINT - 1}px){
  #wrap-desktop{display:none;}
  #wrap-mobile{display:block;}
}
</style>
</head>
<body>
<div id="wrap-desktop" class="stage-outer">
<div id="stage-desktop" class="stage" style="width:${CW}px;height:${flatDesktop.height}px;">
${innerDesktop}
</div>
</div>
<div id="wrap-mobile" class="stage-outer">
<div id="stage-mobile" class="stage" style="width:${MW}px;height:${flatMobile.height}px;">
${innerMobile}
</div>
</div>
<script>
(function(){
  function makeScaler(outerId, stageId, baseW, baseH){
    var outer = document.getElementById(outerId);
    var stage = document.getElementById(stageId);
    return function(){
      if(outer.offsetParent === null && outer.style.display === 'none') return;
      var scale = Math.min(1, window.innerWidth / baseW);
      var offset = (window.innerWidth - baseW * scale) / 2;
      stage.style.transform = 'translateX(' + offset + 'px) scale(' + scale + ')';
      outer.style.height = (baseH * scale) + 'px';
    };
  }
  var scaleDesktop = makeScaler('wrap-desktop', 'stage-desktop', ${CW}, ${flatDesktop.height});
  var scaleMobile = makeScaler('wrap-mobile', 'stage-mobile', ${MW}, ${flatMobile.height});
  function applyAll(){ scaleDesktop(); scaleMobile(); }
  applyAll();
  window.addEventListener('resize', applyAll);
})();
(function(){
  var els = document.querySelectorAll('[data-reveal]');
  if(!('IntersectionObserver' in window)){ els.forEach(function(el){ el.classList.add('is-visible'); }); return; }
  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(entry){
      if(entry.isIntersecting){ entry.target.classList.add('is-visible'); io.unobserve(entry.target); }
    });
  }, { threshold: 0.2 });
  els.forEach(function(el){ io.observe(el); });
})();
(function(){
  var wraps = document.querySelectorAll('[data-lens]');
  wraps.forEach(function(wrap){
    var colorImg = wrap.querySelector('.lens-color');
    var radius = parseInt(wrap.getAttribute('data-lens-radius'), 10) || 130;
    var interacted = false;
    function setPos(x, y){
      colorImg.style.clipPath = 'circle(' + radius + 'px at ' + x + 'px ' + y + 'px)';
    }
    function fromEvent(e){
      var rect = wrap.getBoundingClientRect();
      var point = e.touches ? e.touches[0] : e;
      setPos(point.clientX - rect.left, point.clientY - rect.top);
    }
    wrap.addEventListener('mousemove', fromEvent);
    wrap.addEventListener('touchmove', fromEvent, { passive: true });
    wrap.addEventListener('mouseleave', function(){ setPos(-9999, -9999); });
    wrap.addEventListener('pointerdown', function(){ interacted = true; });
    var t0 = Date.now();
    function sweep(){
      if (interacted) return;
      var elapsed = (Date.now() - t0) / 1000;
      if (elapsed > 4) { setPos(-9999, -9999); return; }
      var rect = wrap.getBoundingClientRect();
      var cx = (Math.sin(elapsed * 1.3) * 0.5 + 0.5) * rect.width;
      setPos(cx, rect.height * 0.5);
      requestAnimationFrame(sweep);
    }
    requestAnimationFrame(sweep);
  });
})();
</script>
</body>
</html>`;
  };

  const download = () => {
    const blob = new Blob([buildHtml()], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "page.html";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  if (view === "gallery") {
    return (
      <div className="min-h-screen w-full p-6" style={{ background: "#E7E3DA" }}>
        <div className="max-w-3xl mx-auto">
          <div className="text-xs tracking-widest uppercase mb-1" style={{ color: "#8B887F", fontFamily: "monospace" }}>
            step 1
          </div>
          <h1 className="text-xl font-semibold text-gray-900 mb-1">テンプレートを選ぶ</h1>
          <p className="text-sm text-gray-600 mb-6">選んだあとは、画像を選んで文字を貼るだけでページが完成します。</p>
          <div className="grid grid-cols-2 gap-4">
            {TEMPLATES.map((tpl) => (
              <TemplateCard
                key={tpl.id}
                tpl={tpl}
                onPick={(id) => {
                  setTemplateId(id);
                  setView("edit");
                }}
              />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full" style={{ background: "#E7E3DA" }}>
      <div className="sticky top-0 z-10 flex items-center gap-3 px-4 py-3" style={{ background: "#1C1B22" }}>
        <button onClick={() => setView("gallery")} className="flex items-center gap-1 text-sm px-2 py-1 rounded" style={{ color: "#F5F3EF" }}>
          <ArrowLeft size={15} />
          テンプレート一覧
        </button>
        <div className="text-sm font-medium ml-2" style={{ color: "#F5F3EF" }}>
          {template.name}
        </div>
        <div className="flex items-center gap-1 text-xs px-2 py-1 rounded ml-2" style={{ color: "#8B887F" }}>
          <Check size={13} />
          {filledCount}/{editFlat.slots.length} 入力済み
        </div>
        <div className="hidden sm:flex items-center gap-1 text-xs px-2 py-1 rounded ml-2" style={{ color: "#8B887F" }}>
          {template.sections.filter((sec) => sec.required || sectionHasContent(sec, getSlotValue)).length}/{template.sections.length} セクション表示中
        </div>
        <div className="hidden sm:flex items-center gap-1 text-xs px-2 py-1 rounded ml-2" style={{ color: template.accent }}>
          <Sparkles size={13} />
          {template.effectLabel}
        </div>
        <div className="ml-auto flex gap-2">
          <button onClick={fillSample} className="flex items-center gap-1 text-sm px-3 py-1.5 rounded" style={{ background: "#2A2932", color: "#F5F3EF" }}>
            <Sparkles size={15} />
            サンプルを挿入
          </button>
          <button onClick={() => setShowPreview(true)} className="flex items-center gap-1 text-sm px-3 py-1.5 rounded" style={{ background: "#2A2932", color: "#F5F3EF" }}>
            <Eye size={15} />
            プレビュー
          </button>
          <button onClick={() => setShowCode(true)} className="flex items-center gap-1 text-sm px-3 py-1.5 rounded" style={{ background: "#2A2932", color: "#F5F3EF" }}>
            <Code2 size={15} />
            コードを見る
          </button>
          <button onClick={download} className="flex items-center gap-1 text-sm px-3 py-1.5 rounded font-medium" style={{ background: template.accent, color: "#fff" }}>
            <Download size={15} />
            HTML書き出し
          </button>
        </div>
      </div>

      <div className="flex justify-center py-8 px-4 overflow-auto">
        <div className="relative shrink-0" style={{ width: CW, height: editFlat.height, background: template.bg, boxShadow: "0 4px 24px rgba(0,0,0,0.15)" }}>
          {editFlat.slots.map((s) => {
            if (s.type === "image" || s.type === "lens") {
              return <ImageSlot key={s.id} slot={s} value={getSlotValue(s.id)} onChange={(v) => setSlotValue(s.id, v)} accent={template.accent} />;
            }
            if (s.type === "link") {
              return <LinkSlot key={s.id} slot={s} value={getSlotValue(s.id)} onChange={(v) => setSlotValue(s.id, v)} accent={template.accent} linkStyle={template.linkStyle} />;
            }
            return <TextSlot key={s.id} slot={s} value={getSlotValue(s.id)} onChange={(v) => setSlotValue(s.id, v)} template={template} />;
          })}
        </div>
      </div>

      {showPreview && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-6">
          <div className="bg-white rounded-lg w-full max-w-xl p-4">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-medium">スクロールプレビュー</span>
              <button onClick={() => setShowPreview(false)} className="p-1">
                <X size={18} />
              </button>
            </div>
            <ScrollPreview template={template} getSlotValue={getSlotValue} />
          </div>
        </div>
      )}

      {showCode && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-6">
          <div className="bg-white rounded-lg w-full max-w-2xl max-h-[80vh] flex flex-col">
            <div className="flex items-center justify-between p-3 border-b">
              <span className="text-sm font-medium">生成されたHTML</span>
              <button onClick={() => setShowCode(false)} className="p-1">
                <X size={18} />
              </button>
            </div>
            <textarea readOnly className="flex-1 p-3 text-xs font-mono outline-none" value={buildHtml()} />
          </div>
        </div>
      )}
    </div>
  );
}
