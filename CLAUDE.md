# hp-builder 引き継ぎメモ

## このプロジェクトについて
テンプレートを選ぶだけで誰でもホームページ(1枚のHTMLファイル)が作れるツール。
画像・文字・リンク先URLを、あらかじめ用意されたテンプレートの枠に差し込むだけで完成する。

## 開発体制
- 方針決め・仕様相談: 別チャット(claude.ai)
- 実装: ここ(Claude Code)
- 作業の区切りごとにこの CLAUDE.md を更新して引き継ぎに使う

## 現在の状態(2026-08-26 時点)
アプリとして動く状態になっている。`npm install` → `npm run dev` で editor が起動する。

### 今回やったこと
1. **土台構築**: Vite + React + Tailwind CSS(`@tailwindcss/vite`)+ lucide-react のプロジェクト一式を作成。
2. **`template-builder.jsx`(1300行の単一ファイル)をテンプレートごとに分割**して移設。元の `template-builder.jsx` は削除済み。
3. `npm run build` が通ること、実際にブラウザ(ヘッドレスChromium)でテンプレート選択→編集→サンプル挿入まで動くことを確認済み。

### ファイル構成
```
hp-builder/
├── package.json / vite.config.js / index.html   … アプリの土台
├── src/
│   ├── main.jsx        … 起動処理
│   ├── App.jsx          … テンプレート一覧画面・編集画面(全体の骨組み)
│   ├── index.css        … Tailwindの読み込み
│   ├── templates/
│   │   ├── index.js       … 全テンプレートをまとめる(ここに新規テンプレートを登録)
│   │   ├── hero.js         … ミニマル・ヒーロー
│   │   ├── profile.js      … プロフィールカード
│   │   ├── gallery.js      … ギャラリー3枚
│   │   ├── notice.js       … お知らせ告知型
│   │   ├── apple.js        … Appleスタイル
│   │   └── lens.js         … カーソルリビール
│   ├── components/
│   │   ├── TemplateCard.jsx     … 一覧画面のカード
│   │   ├── StaticSlotPreview.jsx … カード内のミニプレビュー
│   │   ├── ImageSlot.jsx        … 編集画面の画像入力欄
│   │   ├── TextSlot.jsx         … 編集画面の文字入力欄
│   │   ├── LinkSlot.jsx         … 編集画面のリンク入力欄
│   │   ├── LensLayer.jsx        … カーソルで色が浮かぶ演出(編集画面用)
│   │   └── ScrollPreview.jsx    … スクロールプレビュー画面
│   └── lib/
│       ├── layout.js       … 位置計算・スタイル計算などの共通処理
│       └── htmlExport.js   … HTML書き出し処理(base64画像埋め込み含む)
```

### テンプレートの追加方法
1. `src/templates/新しいid.js` を作成し、`template`(レイアウト定義)と `sample`(お試し挿入用のダミーデータ)を export する。既存ファイル(例: `hero.js`)を参考にする。
2. `src/templates/index.js` の `modules` 配列に追加する。
これだけで一覧画面・編集画面・HTML書き出しすべてに反映される。

### 機能(元のコードから変更なし)
- テンプレート6種類から選択→画像・文字・リンクを編集
- 任意セクションは中身が空なら書き出し時に自動で省略(ページが伸び縮みする)
- PC/スマホでレイアウトが別々に用意されており、書き出したHTMLは画面幅で自動切り替え
- スクロール演出(テンプレートごとに異なる)
- スクロールプレビュー機能
- サンプルデータのワンクリック挿入
- HTML書き出し(単体ファイル、画像はbase64埋め込み)

### 今回あえて触っていない点(ユーザー指示により)
- 画像の書き出し方式(base64埋め込みのまま。変更なし)
- ホスティングまわり(未着手・方針未定)

## 動かし方
```bash
npm install
npm run dev     # 開発サーバー起動
npm run build   # 本番ビルド(dist/ に出力)
```

## 次に決めたいこと(方針相談待ち)
- テンプレートの追加予定(今後どんなデザインを増やすか)
- 書き出したHTMLファイルの公開方法(自分のサーバーにアップロードする想定か、将来的にツール側でホスティングまで担うか)
- 画像サイズの上限や書き出しファイルの容量について検討が必要か
