# 廉価版の内容を変更する手順書

廉価版（S3 版）の文言・料金・対応エリア・診断の内容を変える手順と、機能を消す・戻す手順をまとめています。
ニュース・コラムの書き方は [EDITING_LITE.md](EDITING_LITE.md) を参照してください。

## 目次

1. [基本の流れ](#1-基本の流れ)
2. [画面の文字がどのファイルにあるか探す](#2-画面の文字がどのファイルにあるか探す)
3. [書き換えるときのルール](#3-書き換えるときのルール)
4. [料金シミュレーターの金額を変える](#4-料金シミュレーターの金額を変える)
5. [給与シミュレーターの金額を変える](#5-給与シミュレーターの金額を変える)
6. [対応エリアを変える（例: 大阪だけにする）](#6-対応エリアを変える例-大阪だけにする)
7. [警備プラン診断の質問・結果を変える](#7-警備プラン診断の質問結果を変える)
8. [向いている職種診断を変える](#8-向いている職種診断を変える)
9. [機能を消す・戻す（例: 料金の目安・導入事例）](#9-機能を消す戻す例-料金の目安導入事例)
10. [一部の項目だけを消す・戻す（コメントアウト）](#10-一部の項目だけを消す戻すコメントアウト)
11. [採用情報の募集職種・社員インタビューを変える](#11-採用情報の募集職種社員インタビューを変える)

---

## 1. 基本の流れ

コマンドはすべて **Ubuntu（WSL）のターミナル**で、**プロジェクトのフォルダ（`fsi-site`）** で実行します。
（フォルダの準備は [SETUP.md](SETUP.md) を参照）

1. ファイルを書き換えて保存する
2. 画面で確かめる

   ```bash
   npm run dev:lite        # http://localhost:5173 を開く。保存するたびに画面が自動で変わる（止めるときは Ctrl+C）
   ```

3. 公開用に作って、間違いがないか調べる

   ```bash
   npm run build:lite      # 公開用のファイルを作る
   npm run check:lite      # リンク切れなどを調べる。最後に「OK: 公開できる状態です。」と出れば問題なし
   ```

4. 公開する（`bash infra/cloudformation/deploy.sh` など。GitHub の自動デプロイを使っていれば `main` に push するだけ）

> 書き方を間違えると、手順2の画面が真っ白になったり、手順3でエラーが出て止まったりします。
> エラーの文にファイル名と行番号が出るので、その場所を見直してください。困ったら Git で元に戻せます（`git checkout -- ファイル名`）。

---

## 2. 画面の文字がどのファイルにあるか探す

### いちばん簡単な方法: 画面の文字で検索する

1. VS Code（Kiro）で **Ctrl + Shift + F**（ファイルをまたいで検索）を押す
2. 画面に出ている文字をそのまま入れる（例: `守りたい場所はどこですか`）
3. 「含めるファイル」に `src/content` と入れると、文言のファイルだけから探せる
4. 見つかった行の `"..."` の中を書き換える

英語ページの文字は `src/content/en/`、日本語は `src/content/ja/` にあります。**両方を直してください。**

### ページとファイルの対応表

| ページ | 日本語のファイル | 中の場所（キー） |
|------|------|------|
| トップページ | `src/content/ja/home.js` | `hero`（一番上）、`tools`（お役立ちツール）、`control`（管制センター） |
| 事業内容 | `src/content/ja/services.js` | `items`（6つの事業） |
| 導入事例 | `src/content/ja/cases.js` | `items` |
| 警備料金シミュレーター（`/estimate/`） | `src/content/ja/tools.js` | `estimate` ／ 金額は `src/content/pricing.js` |
| 警備プラン診断（`/diagnosis/`） | `src/content/ja/tools.js` | `diagnosis` |
| 資料ダウンロード・会社案内 | `src/content/ja/tools.js` | `downloads` ・ `brochure` |
| 対応エリア（`/areas/`） | `src/content/ja/areas.js` | `items`（地域ごと） |
| 警備の用語集 | `src/content/ja/glossary.js` | `items` |
| 認定・資格・保険 | `src/content/ja/credentials.js` | — |
| 企業情報 | `src/content/ja/company.js` | — |
| 採用情報の見出し・数字・福利厚生・選考フロー | `src/content/ja/recruit.js` | — |
| **募集職種**・職種の詳細 | `src/content/ja/recruit/jobs.js` | 職種ごとの `{ ... }`（[11章](#11-採用情報の募集職種社員インタビューを変える)） |
| **社員インタビュー** | `src/content/ja/recruit/interviews.js` | 人ごとの `{ ... }`（[11章](#11-採用情報の募集職種社員インタビューを変える)） |
| 給与シミュレーター・応募メール・職種診断・資格取得支援 | `src/content/ja/careers.js` | `salary` ・ `apply` ・ `workstyle` ・ `qualifications` ／ 金額は `src/content/pricing.js` |
| よくある質問 | `src/content/ja/faq.js` | — |
| お問い合わせ | `src/content/ja/contact.js` | — |
| ヘッダー・フッター・ボタン名など共通の文字 | `src/content/ja/common.js` | — |
| メニュー・フッター・サイトマップのリンク | `src/editions/lite/nav.js` | `headerNav` ・ `footerNav` ・ `sitemap` |
| 社名・住所・電話・メール | `src/content/company-profile.js` | — |
| 画面上部のお知らせ | `src/editions/lite/announcements.js` | — |

例: 警備プラン診断の画面と、`src/content/ja/tools.js` の `diagnosis` の対応

| 画面に出ている文字 | 書いてある場所 |
|------|------|
| DIAGNOSIS | `eyebrow` |
| 警備プラン診断 | `title` |
| 4つの質問に答えると、… | `lead`（`{count}` に質問の数が自動で入る） |
| 質問 1 / 4 | `progress` |
| 守りたい場所はどこですか？ | `questions` の1つ目の `q` |
| ビル・商業施設・病院など | `questions` の1つ目の `options` の `label` |

---

## 3. 書き換えるときのルール

```js
title: "警備プラン診断",        // ← "..." の中だけを書き換える
lead: "1行目\n2行目",           // ← \n で改行
items: [
  { label: "A", value: 1 },     // ← 1件は { ... }, で1まとまり。最後のカンマ（,）を消さない
  { label: "B", value: 2 },
],
```

- `"..."` の中の文字だけを書き換え、`title:` のような項目名、カッコ `{ } [ ]`、カンマ `,` は消さない
- 文字の中に `"` を入れたいときは `「」` を使う
- `` `...${P.siteName}...` `` のような書き方は、`${...}` の部分に社名などが自動で入る。`${...}` は消さない
- 数字（金額・人数）は `"` で囲まない（`price: 2800` は正しい。`price: "2,800"` は間違い。カンマも付けない）
- 項目を増やすときは、同じ形の `{ ... },` をコピーして中身を書き換える
- `slug`（URL になる英語の名前）は、日本語と英語のファイルで同じにする

---

## 4. 料金シミュレーターの金額を変える

ファイル: **`src/content/pricing.js`** の `ESTIMATE`（日本語・英語のページで共通）

### 全体の設定

```js
export const ESTIMATE = {
  taxRate: 0.1,          // 消費税率（10% → 0.1）
  nightRate: 1.25,       // 深夜（22時〜翌5時）の割増率（25%増し → 1.25）
  holidayRate: 1.1,      // 土日祝日の割増率（10%増し → 1.1）
  qualifiedPerDay: 3000, // 検定合格警備員を1人配置するときの、1日あたりの加算（円）
  maxGuards: 50,         // 入力できる人数の上限
  maxDays: 31,           // 入力できる日数の上限
  maxVisits: 12,         // 入力できる巡回回数の上限（1日あたり）
  ...
```

### 時間帯（勤務の形）

```js
  slots: {
    day:   { hours: 8,  night: 0 },  // 日勤: 8時間、そのうち深夜0時間
    half:  { hours: 4,  night: 0 },  // 半日: 4時間
    night: { hours: 8,  night: 7 },  // 夜勤: 8時間、そのうち深夜7時間（深夜割増が付く）
    full:  { hours: 24, night: 7 },  // 24時間勤務
  },
```

時間帯の名前（「日勤（8時間）」など）は `src/content/ja/tools.js` の `estimate.slotNames` で変えます。

### 警備の種類ごとの単価

```js
  services: {
    "facility-security": { unit: "hour",  price: 2800, slots: ["day", "half", "night", "full"], qualified: true },
    "patrol-security":   { unit: "visit", price: 3500 },
    ...
  },
```

| 項目 | 意味 |
|------|------|
| `"facility-security"` | 警備の種類。`src/content/ja/services.js` の `slug` と同じ名前にする |
| `unit: "hour"` | 「警備員1人・1時間あたり」の単価で計算する |
| `unit: "visit"` | 「巡回1回あたり」の単価で計算する（巡回警備向け） |
| `price` | 単価（円・税抜） |
| `slots` | 選べる時間帯（上の `slots` の名前） |
| `qualified` | `true` なら「検定合格警備員の人数」を入力できる |

計算のしかた（例: 交通誘導・日勤・2人・平日5日）

```
1人1日 = 2500円 × 8時間 = 20,000円
1日    = 20,000円 × 2人 = 40,000円
小計   = 40,000円 × 5日 = 200,000円（土日祝日の日は × 1.1）
合計   = 200,000円 + 消費税 20,000円 = 220,000円
```

### よくある変更

| やりたいこと | 方法 |
|------|------|
| 単価を変える | `price` の数字を書き換える |
| ある警備をシミュレーターで選べないようにする | その行の先頭に `//` を付ける（[10章](#10-一部の項目だけを消す戻すコメントアウト)） |
| 時間帯の選択肢を減らす | `slots: ["day", "half"]` のように、残したいものだけにする |
| 新しい警備を足す | 先に `services.js` に事業を足し、同じ `slug` で1行足す |

### 公開前に必ず

単価を実際の料金に直したら、`src/content/ja/tools.js`（と `en/tools.js`）の `estimate.notes` から
「表示の金額は架空のサンプルです。」の行を消してください。`npm run check:lite` の注意が消えます。

---

## 5. 給与シミュレーターの金額を変える

ファイル: **`src/content/pricing.js`** の `PAY`

```js
export const PAY = {
  shifts: {
    day: 11000,    // 日勤1回の給与（円）
    night: 14500,  // 夜勤1回（深夜手当込み）
    full: 24000,   // 24時間勤務1回
  },
  allowances: {
    qualification: 5000,  // 検定資格手当（1資格・1か月）
    leader: 10000,        // 隊長手当（1か月）
    family: 8000,         // 家族手当（1か月）
  },
  maxQualifications: 3,   // 資格の数の上限
  maxShifts: 26,          // 1か月の勤務回数の上限
  warnShifts: 23,         // これを超えると「多すぎる」と表示（24時間勤務は2回分）
};
```

手当の名前・説明は `src/content/ja/careers.js` の `salary.allowances` で変えます（`id` は `PAY.allowances` の名前と同じにする）。
公開前に `salary.notes` の「架空のサンプル」の行を消してください。

---

## 6. 対応エリアを変える（例: 大阪だけにする）

ファイル: **`src/content/ja/areas.js`** と **`src/content/en/areas.js`**

`items` の1件が1つの地域で、1件ごとにページ（`/areas/<slug>/`）ができます。
地図の色、エリアの一覧、応募メールの「希望の勤務エリア」、会社案内（印刷用）は、ここから自動で作られます。

### 項目の意味

| 項目 | 意味 |
|------|------|
| `slug` | URL になる名前（例: `osaka` → `/areas/osaka/`）。英小文字・数字・ハイフン |
| `pref` | 都道府県コード（下の表）。地図のどのマスに色を付けるかに使う |
| `name` | 地域名（例: `大阪府`） |
| `title` | ページの見出し・検索結果のタイトル |
| `summary` | 一覧のカードと検索結果の説明（1〜2文） |
| `lead` | ページ上部の説明 |
| `office` | 担当の営業所（`name` と `address`） |
| `cities` | 主な対応地域（箇条書き） |
| `services` | 対応している警備（`services.js` の `slug`） |
| `response` | 緊急時の対応の説明 |
| `features` | この地域の特徴（段落ごと） |
| `cases` | この地域の実績として出す導入事例（`cases.js` の `slug`。なければ `[]`） |
| `faq` | よくある質問 |

`partial` には「ご相談に応じて対応」する都道府県のコードを書きます（地図で薄い色。ページは作らない）。

### 手順: 東京・神奈川・埼玉・千葉 → 大阪だけにする

**手順1.** `src/content/ja/areas.js` の上のほうの説明を書き換える

```js
  description: `${P.siteName}の対応エリア。大阪府を中心に、施設警備・巡回警備・交通誘導警備・雑踏警備などを提供しています。`,
  lead: "大阪府を中心に、警備サービスを提供しています。",
  ...
  partial: [26, 28, 29],    // 京都府・兵庫県・奈良県は「ご相談に応じて対応」（不要なら [] にする）
  partialTitle: "ご相談に応じて対応するエリア",
  partialText: "京都府・兵庫県・奈良県は、現場の場所と内容によって対応します。お気軽にご相談ください。",
```

**手順2.** `items: [ ... ]` の中身を、大阪の1件だけにする（今の4件を消して、次を貼り付ける）

```js
  items: [
    {
      slug: "osaka",
      pref: 27,
      name: "大阪府",
      title: "大阪府の警備サービス",
      summary: "大阪営業所が担当。梅田・難波のオフィスビルや商業施設の常駐警備、湾岸部の物流倉庫の巡回警備に対応します。",
      lead: "大阪営業所が担当する大阪府では、梅田・難波のオフィスビル・商業施設の常駐警備から、湾岸部の物流倉庫の巡回警備、イベントの雑踏警備まで対応しています。",
      office: { name: "大阪営業所", address: "大阪府大阪市北区（サンプル）" },
      cities: ["大阪市（北区・中央区・西区など）", "堺市", "豊中市・吹田市", "東大阪市・八尾市", "そのほかの府内（ご相談）"],
      services: ["facility-security", "patrol-security", "safety-security", "traffic-security", "crowd-security", "parking-security"],
      response: "大阪営業所から、近くにいる巡回の隊員を向かわせます。大阪市内は、到着まで30分程度が目安です（サンプル）。",
      features: [
        "梅田・難波などの都心部はオフィスビルと商業施設が集まり、常駐警備と防災センター業務のご依頼が中心です。",
        "湾岸部には夜間に無人になる物流倉庫が多く、複数の倉庫をまとめて回る巡回警備が向いています。",
      ],
      cases: [],
      faq: [
        { q: "大阪府の全域に対応していますか？", a: "大阪市・堺市を中心に対応しています。そのほかの地域は、現場の場所と内容によって対応します。" },
      ],
    },
  ],
```

**手順3.** `src/content/en/areas.js` も同じように書き換える（`slug` と `pref` は日本語と同じ `osaka`・`27`）

```js
  description: `${P.siteName} service areas: facility security, patrol, traffic control and crowd control mainly in Osaka.`,
  lead: "We provide security services mainly in Osaka Prefecture.",
  partial: [26, 28, 29],
  partialText: "We cover Kyoto, Hyogo and Nara depending on the location and type of work. Please feel free to ask.",
  items: [
    {
      slug: "osaka",
      pref: 27,
      name: "Osaka",
      title: "Security Services in Osaka",
      summary: "Served by our Osaka office: on-site security in Umeda and Namba and patrols of bayside warehouses.",
      lead: "In Osaka, served by our Osaka office, we cover on-site security for office buildings and commercial facilities, patrols of bayside logistics warehouses and crowd control for events.",
      office: { name: "Osaka office", address: "Kita-ku, Osaka (sample)" },
      cities: ["Osaka City (Kita, Chuo, Nishi and more)", "Sakai", "Toyonaka and Suita", "Higashiosaka and Yao", "Other areas (on request)"],
      services: ["facility-security", "patrol-security", "safety-security", "traffic-security", "crowd-security", "parking-security"],
      response: "Our Osaka office dispatches the nearest patrol guard. Within Osaka City, arrival takes about 30 minutes (sample).",
      features: [
        "Central Osaka is packed with office buildings and commercial facilities, so most requests are for on-site security and control-room operations.",
        "The bayside area has many warehouses that are empty at night, which suits patrols covering several warehouses in one route.",
      ],
      cases: [],
      faq: [
        { q: "Do you cover all of Osaka Prefecture?", a: "We mainly cover Osaka City and Sakai. Other areas depend on the location and type of work." },
      ],
    },
  ],
```

**手順4.** 地域名が書いてあるほかの場所も直す（`Ctrl + Shift + F` で `東京` `神奈川` などを検索すると見つかる）

| 場所 | 直す内容 |
|------|------|
| `src/content/company-profile.js` | 本社の住所・地図の場所（`address`・`mapQuery`・`routes`） |
| `src/content/ja/credentials.js`・`en/credentials.js` | 営業所の一覧（`offices`） |
| `src/content/ja/home.js` | トップの「管制センター」の文章（必要なら） |
| `src/content/ja/faq.js`・`en/faq.js` | 対応エリアについての質問があれば |
| `src/editions/lite/news/`・`columns/` の記事 | `/areas/tokyo/` などへのリンクがあれば |

**手順5.** 確かめる

```bash
npm run build:lite
npm run check:lite
```

`/areas/tokyo/` などの古いページへのリンクが残っていると「リンク切れ」と出るので、そのファイルを直します。
地域が1つだけのときは、地域ページの「ほかの対応エリア」の欄は自動で出なくなります。

### 都道府県コード（`pref` と `partial` に書く数字）

| | | | | | |
|---|---|---|---|---|---|
| 1 北海道 | 2 青森 | 3 岩手 | 4 宮城 | 5 秋田 | 6 山形 |
| 7 福島 | 8 茨城 | 9 栃木 | 10 群馬 | 11 埼玉 | 12 千葉 |
| 13 東京 | 14 神奈川 | 15 新潟 | 16 富山 | 17 石川 | 18 福井 |
| 19 山梨 | 20 長野 | 21 岐阜 | 22 静岡 | 23 愛知 | 24 三重 |
| 25 滋賀 | 26 京都 | 27 大阪 | 28 兵庫 | 29 奈良 | 30 和歌山 |
| 31 鳥取 | 32 島根 | 33 岡山 | 34 広島 | 35 山口 | 36 徳島 |
| 37 香川 | 38 愛媛 | 39 高知 | 40 福岡 | 41 佐賀 | 42 長崎 |
| 43 熊本 | 44 大分 | 45 宮崎 | 46 鹿児島 | 47 沖縄 | |

### 地域を足す・減らす

- **足す**: `items` の中の `{ ... },` を1件コピーして、`slug`・`pref`・文章を書き換える（英語のファイルにも足す）
- **減らす**: その地域の `{ ... },` を消す（あとで戻したいなら、消さずに [コメントアウト](#10-一部の項目だけを消す戻すコメントアウト) する）
- **対応エリアのページそのものを使わない**: [9章](#9-機能を消す戻す例-料金の目安導入事例) で `areas: false` にする

> 地名だけを入れ替えた同じ文章の地域ページを増やすと、検索エンジンの評価が下がります。
> 地域ごとの実績・営業所・特徴を書ける地域だけページにしてください。

---

## 7. 警備プラン診断の質問・結果を変える

ファイル: **`src/content/ja/tools.js`** の `diagnosis`（英語は `src/content/en/tools.js`）

### しくみ

選択肢ごとに「どの警備に何点入るか」（`scores`）を決めておき、すべての質問に答えたあと、
**合計点がいちばん高い警備**を「おすすめ」、2番目を「あわせて検討したい警備」として表示します。
同じ点数のときは、`services.js` の `items` の並びで先にある警備が上になります。

```js
    questions: [
      {
        id: "place",                          // 質問の名前（ほかと重ならない英語。画面には出ない）
        q: "守りたい場所はどこですか？",       // 質問の文
        options: [
          {
            label: "ビル・商業施設・病院など", // 選択肢の文
            scores: { "facility-security": 3, "safety-security": 1 },  // 施設警備に3点、保安警備に1点
          },
          { label: "道路・工事現場", scores: { "traffic-security": 3 } },
          ...
        ],
      },
      ...
    ],
```

`scores` に書く名前は、`src/content/ja/services.js` の `slug` です。

| slug | 警備 |
|------|------|
| `facility-security` | 施設警備業務 |
| `patrol-security` | 巡回警備業務 |
| `safety-security` | 保安警備業務 |
| `traffic-security` | 交通誘導警備業務 |
| `crowd-security` | 雑踏警備業務 |
| `parking-security` | 駐車場警備業務 |

### よくある変更

| やりたいこと | 方法 |
|------|------|
| 質問・選択肢の文を変える | `q` や `label` の `"..."` を書き換える |
| 選択肢を足す | `options` の中の `{ label: ..., scores: { ... } },` を1行コピーして書き換える |
| 選択肢を減らす | その行を消す（またはコメントアウト） |
| 質問を足す | `questions` の中の `{ id: ..., q: ..., options: [ ... ] },` のまとまりをコピーして、`id` を別の名前にする |
| 質問を減らす | そのまとまりを消す（またはコメントアウト） |
| 結果を出やすく・出にくくする | `scores` の点数を変える（大きいほど選ばれやすい） |
| 結果の説明文を変える | `reasons` の、その警備の `slug` の文を書き換える |

- 質問の数は、画面の「4つの質問に答えると…」「質問 1 / 4」に**自動で反映**されます（`lead` の `{count}`）
- トップページと採用情報のカードの「4つの質問で…」は自動では変わらないので、`home.js` の `tools.items` と `recruit.js` の `tools.items` の文も直してください
- 英語のファイル（`en/tools.js`）も同じ数・同じ並びの質問にしてください

### 例: 「予算」の質問を足す

`questions: [ ... ]` の最後の `},` のあとに貼り付けます。

```js
      {
        id: "budget",
        q: "ご予算の考え方に近いものは？",
        options: [
          { label: "費用をできるだけ抑えたい", scores: { "patrol-security": 2, "parking-security": 1 } },
          { label: "安全をいちばんに考えたい", scores: { "facility-security": 2, "safety-security": 1 } },
        ],
      },
```

---

## 8. 向いている職種診断を変える

ファイル: **`src/content/ja/careers.js`** の `workstyle`（英語は `src/content/en/careers.js`）

しくみと書き方は [7章](#7-警備プラン診断の質問結果を変える) と同じです。違いは `scores` に書く名前が
**職種の `slug`**（`src/content/ja/recruit.js` の `jobs.items`）であることです。

| slug | 職種 |
|------|------|
| `facility-guard` | 施設警備員 |
| `patrol-guard` | 巡回警備員 |
| `traffic-crowd-guard` | 交通誘導・雑踏警備員 |
| `control-center-operator` | 管制センター員 |
| `training-instructor` | 教育担当 |
| `administration` | 総務・人事・経理 |

結果の説明文は `workstyle.reasons` にあります。

---

## 9. 機能を消す・戻す（例: 料金の目安・導入事例）

ファイル: **`src/editions/lite/config.js`** の `FEATURES`

**`true` を `false` に変えるだけ**で、その機能を消せます。`true` に戻せば元どおりになります。
ページのプログラムや文言のファイルは消さずに残るので、いつでも戻せます。

### 例: 「料金の目安」（料金シミュレーター）と「導入事例」を消す

```js
export const FEATURES = {
  ...
  cases: false,     // ← true を false に（導入事例を消す）
  estimate: false,  // ← true を false に（料金の目安を消す）
  ...
};
```

自動で消えるもの:

| 機能 | 自動で消えるもの |
|------|------|
| `cases: false`（導入事例） | `/cases/` と事例ごとのページ、ヘッダー・フッター・サイトマップのリンク、トップの事例のスライドと「導入事例をすべて見る」、事業内容・地域ページの「関連する導入事例」、サイト内検索の結果、sitemap.xml |
| `estimate: false`（料金の目安） | `/estimate/`、ヘッダーの「料金の目安」、フッター・サイトマップのリンク、トップの「お役立ちツール」のカード、スマホの画面下の「料金の目安」ボタン、事業内容・地域ページ・診断結果の「料金の目安を計算する」ボタン、料金シミュレーターのお知らせバナー、サイト内検索の結果 |

トップページの「実績紹介」は、導入事例を消しても上の数字（契約施設数など）だけ残ります。

**手で直すもの: 記事の中のリンク**

ニュース・コラムの本文（Markdown）に書いたリンクは自動では消えません。
`npm run build:lite` → `npm run check:lite` を実行すると「リンク切れ」として場所が出るので、その文を直します。
今のサンプル記事では次の2つが該当します。

| 消す機能 | 記事 | 直す文 |
|------|------|------|
| 導入事例 | `src/editions/lite/columns/2025-06-25-traffic-guidance-basics.md`（と `.en.md`） | `[道路工事の交通誘導](/cases/road-construction-traffic)` |
| 料金の目安 | `src/editions/lite/columns/2025-07-05-summer-crime-prevention.md` | `[警備料金シミュレーター](/estimate/)` |

リンクだけ外したいときは `[警備料金シミュレーター](/estimate/)` を `警備料金シミュレーター` のように、
`[` `]` と `( ... )` を消して文字だけにします。

> `check:lite` でリンク切れのエラーがあると、デプロイスクリプトは公開せずに止まります（壊れたリンクのサイトが公開されないようにするため）。

**戻すとき**: `false` を `true` に戻し、記事のリンクも元に戻します（Git の履歴から戻せます）。

### スイッチの一覧

| 名前 | 機能 |
|------|------|
| `cases` | 導入事例 |
| `estimate` | 警備料金シミュレーター（料金の目安） |
| `diagnosis` | 警備プラン診断 |
| `downloads` | 資料ダウンロード・会社案内（印刷用） |
| `careerTools` | 給与シミュレーター・応募メールの作成・向いている職種診断・資格取得支援 |
| `areas` | 対応エリア |
| `glossary` | 警備の用語集 |
| `credentials` | 認定・資格・保険 |
| `faq` | よくある質問 |
| `search` | サイト内検索 |
| `columns` | コラム |
| `rss` | RSS 配信 |
| `controlCenter` | トップページの「管制センター」の表示 |
| `mobileCta` | スマホの画面下の固定ボタン |
| `announcements` | 画面上部のお知らせ |
| `viewTransitions` | ページ切り替えのアニメーション |
| `pwa` | ホーム画面への追加・通信なしでの表示 |

---

## 10. 一部の項目だけを消す・戻す（コメントアウト）

機能はそのままで、**1件だけ**（メニューの1項目、事例の1件、地域の1つ、診断の選択肢の1つなど）を一時的に消したいときは、
その行の先頭に `//` を付けます（コメントアウト）。`//` を消せば元に戻ります。

### 1行のもの（メニューのリンク・料金表の1行・選択肢など）

例: ヘッダーから「料金の目安」だけを外す（ページは残す）… `src/editions/lite/nav.js`

```js
export const headerNav = [
  { label: "事業内容", labelEn: "Services", to: "/services" },
  { label: "導入事例", labelEn: "Cases", to: "/cases", feature: "cases" },
  // { label: "料金の目安", labelEn: "Pricing", to: "/estimate", feature: "estimate" },   ← 先頭に // を付けた
  { label: "ニュース", labelEn: "News", to: "/news" },
```

例: 料金シミュレーターで駐車場警備を選べないようにする … `src/content/pricing.js`

```js
    // "parking-security": { unit: "hour", price: 2500, slots: ["day", "half"], qualified: false },
```

### 何行にもわたるもの（事例の1件・地域の1つ・診断の質問など）

`{` から、対応する `},` までを `/*` と `*/` で囲みます。

```js
  items: [
    { slug: "tokyo", ... },
    /*
    {
      slug: "kanagawa",
      ...
    },
    */
    { slug: "saitama", ... },
  ],
```

VS Code（Kiro）では、消したい行をまとめて選んで **Ctrl + /** を押すと、選んだ行すべての先頭に `//` が付きます
（もう一度押すと外れます）。こちらのほうが簡単です。

### 注意

- `{` と `}`、`[` と `]` の組が崩れないように、**まとまりごと**コメントアウトする
- 日本語と英語のファイルの両方を同じようにする（片方だけだと、英語ページで項目がずれる）
- 事例・事業・職種・地域を1件消すと、そのページへのリンクがほかに残っている場合があります。
  `npm run check:lite` でリンク切れを確かめてください
  （例: 事業内容を1件消したら、`src/editions/lite/nav.js` のフッター・サイトマップのその事業の行もコメントアウトする）

---

## 11. 採用情報の募集職種・社員インタビューを変える

採用情報の「募集職種」と「社員インタビュー」は、ほかの文言とは**別のファイル**に分けてあります。
職種や人を足す・消す・直すときは、次の4つのファイルだけを触れば済みます。

| 何を | 日本語 | 英語 |
|------|------|------|
| 募集職種 | `src/content/ja/recruit/jobs.js` | `src/content/en/recruit/jobs.js` |
| 社員インタビュー | `src/content/ja/recruit/interviews.js` | `src/content/en/recruit/interviews.js` |

（見出し・「数字で見る職場環境」・福利厚生・選考フローは、これまでどおり `src/content/ja/recruit.js` です。）

画面との対応（募集職種）:

| 画面に出ているもの | 書いてある項目 |
|------|------|
| カード上の「警備職」「管制・教育」 | `category` |
| カードの見出し | `title` |
| カードの説明 | `desc` |
| カード下の「新卒 / 中途」 | `types` |
| 絞り込みボタン（職種・採用区分） | `category` と `types` から**自動で作られる**（手で足す必要なし） |
| 詳細ページの「仕事内容」「応募資格」「歓迎する経験・スキル」 | `responsibilities` `requirements` `preferred` |
| 詳細ページの「1日の流れ」 | `dayFlow` |
| 詳細ページの「勤務条件」の表 | `types`（採用区分）・`employmentType`・`location`・`dailyPay`・`workStyle`・`conditions`・`datePosted`、全職種共通の行は `recruit.js` の `jobs.commonConditions`（[11-3](#11-3-勤務条件を変える)） |

### 11-1. 募集職種を足す

**手順1.** `src/content/ja/recruit/jobs.js` を開く。ファイルの先頭に、項目の説明とひな形が書いてあります。

**手順2.** ファイルのいちばん下の `];` の1行上（最後の職種の `},` のあと）に、次を貼り付けて書き換える。

```js
  {
    slug: "event-guard",                 // URL になる名前（半角英小文字・数字・ハイフン）。ほかの職種と重ならないこと
    category: "警備職",                  // 職種の分類。同じ名前なら同じ絞り込みボタンにまとまる
    title: "イベント警備員",
    types: ["新卒", "中途"],             // 採用区分
    desc: "コンサート・スポーツ観戦会場で、来場者の誘導と安全確保を担当。",
    employmentType: "FULL_TIME",         // FULL_TIME（正社員）/ PART_TIME / CONTRACTOR（契約社員）/ INTERN
    dailyPay: { min: 10000, max: 14000 },     // 日給（円）。数字だけ。公開しないなら、この行ごと消す（年収・月給は書かない）
    datePosted: "2025-07-01",            // 掲載を始めた日
    workStyle: "イベントの日程に合わせたシフト制／月8〜10日の休み",
    conditions: [{ label: "イベント手当", value: "大規模イベントの日は、日給に手当が加わります" }],  // この職種だけの勤務条件の行（なければ消す）
    responsibilities: ["来場者の入場列の整理", "会場内の巡回", "迷子・急病人への対応"],
    requirements: ["警備員の欠格事由に該当しないこと"],
    preferred: ["雑踏警備業務の検定資格"],     // なければ、この行ごと消す
    dayFlow: [                           // なければ、この行から ], までを消す
      { time: "15:00", title: "会場に集合", text: "配置と合図を確認します。" },
      { time: "18:00", title: "開場", text: "入場列を整理します。" },
    ],
  },
```

**手順3.** 英語版 `src/content/en/recruit/jobs.js` にも、**同じ `slug`** で足す（文章は英語に。`category` と `types` は英語の名前）。

**手順4.** 画面で確かめる。

```bash
npm run dev:lite        # http://localhost:5173/recruit/ を開く
```

- 募集職種のカードが増えている
- 絞り込みボタンに新しい `category` が出ている（新しい分類にしたときだけ）
- カードを押すと、詳細ページ（`/recruit/jobs/event-guard/`）が開く

**手順5.** 公開用に作って確かめる。

```bash
npm run build:lite
npm run check:lite
```

書き間違いがあると、`build:lite` が**何が間違っているか**を表示して止まります。

| 表示される例 | 直し方 |
|------|------|
| `日本語にあって en にない slug → event-guard` | 英語版にも同じ `slug` の職種を足す |
| `slug「Event Guard」は、半角英小文字・数字・ハイフンだけで…` | `slug` を `event-guard` のように直す |
| `dailyPay は { min: 数字, max: 数字 } で…` | 金額は `"` で囲まず、カンマも付けない（`10000`） |
| `salary（年収）は使えません…` | `salary:` を `dailyPay:`（日給）に書き換える |
| `「年収」は書けません（このサイトは日給制です…）` | 該当の文から、年収・月給・年俸の記載を消し、日給で書く |
| `employmentType は FULL_TIME / … のどれかに…` | 指定の4つのどれかにする |
| `dayFlow の time は 8:30 の形式で…` | `time: "8:30"` のように書く |
| `募集職種「…」: responsibilities がありません` | 必須項目が空。仕事内容などを書く |

### 11-2. 募集職種を消す・一時的に隠す

- **募集を終えた（もう戻さない）**: その職種の `{ ... },` を、日本語・英語の両方から消す
- **一時的に停止したい（あとで再開する）**: その職種に `hidden: true,` を1行足す（日本語・英語の両方）

  ```js
  {
    slug: "patrol-guard",
    hidden: true,        // ← これを足すと、一覧・詳細ページ・検索・sitemap.xml のどこにも出なくなる
    category: "警備職",
    ...
  ```

  再開するときは `hidden: true,` の行を消す（または `hidden: false,`）。ほかの項目はそのまま残るので、書き直す必要はありません。

- 絞り込みボタンは自動で作られるので、その分類の職種がなくなれば、ボタンも自動で消えます
- すべての職種を消す・隠すと、「現在、募集中の職種はありません。」と表示されます（文は `src/content/ja/recruit.js` の `jobs.none`）
- 古い求人を公開したままにすると、Google の求人検索での評価が下がることがあります。締め切った職種は、早めに消すか `hidden: true` にしてください
- 掲載終了日を決めている求人は、`validThrough: "2025-12-31",` を足すと、求人検索にその日までと伝わります

### 11-2b. 給与・応募方法など、そのほかの内容を直す

- 給与（日給制）: `dailyPay: { min: 10000, max: 14000 }`（日給・円）。詳細ページには「日給 10,000円〜14,000円（経験・資格を考慮して決定）」のように出ます。
  文を自由に書きたいときは、`payText: "日給 12,000円〜（試用期間中は 11,000円）"` を足す（`payText` があれば、そちらが優先されます）
- **年収・月給・年俸は、サイトのどこにも書きません**（規則）。書くと `npm run build:lite` と `npm run check:lite` がエラーで止めます
- 勤務地: 書かなければ、`src/content/company-profile.js` の住所が出ます。職種ごとに変えたいときは `location: "大阪府大阪市北区（梅田エリアの現場）"` を足す
- 応募方法: 職種ごとではなく、`src/content/ja/careers.js` の `apply`（応募メールの作成）と、`company-profile.js` の `recruitEmail`（応募の宛先）で変えます
- 職種の説明（仕事内容など）に `"` を入れたいときは `「」` を使う

### 11-3. 勤務条件を変える

職種の詳細ページの「勤務条件」の表は、上から次の行が並びます。

| 行 | どこで変えるか |
|------|------|
| 採用区分 | 職種の `types` |
| 雇用形態 | 職種の `employmentType`（`FULL_TIME` など） |
| 勤務地 | 全職種共通は `src/content/ja/recruit.js` の `jobs.workLocation`（今は「大阪府とその周辺（現場により異なります）」。`region` は求人検索に伝える都道府県）。職種ごとに変えるなら職種の `location` |
| 給与 | 職種の `dailyPay`（日給）。自由な文なら `payText` |
| 勤務時間・働き方 | 職種の `workStyle` |
| **全職種に共通の行**（休日・休暇、昇給・賞与、待遇・福利厚生、交通費、試用期間） | `src/content/ja/recruit.js` の `jobs.commonConditions` |
| **その職種だけの行** | 職種の `conditions` |
| 掲載日 | 職種の `datePosted` |

**全職種に共通の行を変える**（`src/content/ja/recruit.js`）

```js
    commonConditions: [
      { label: "休日・休暇", value: "シフト制（年間休日110日以上）／有給休暇／育児・介護休業" },
      { label: "昇給・賞与", value: "昇給あり（年1回）／賞与あり（業績による）" },
      { label: "待遇・福利厚生", value: "各種社会保険完備／制服・装備の貸与／資格取得支援制度／夜勤手当・資格手当" },
      { label: "交通費", value: "全額支給（上限あり）" },
      { label: "試用期間", value: "3か月（待遇の変更なし）" },
    ],
```

| やりたいこと | 方法 |
|------|------|
| 内容を変える | `value` の `"..."` を書き換える |
| 行を足す | 同じ形の `{ label: "...", value: "..." },` を足す（英語版 `en/recruit.js` にも、同じ順番・同じ件数で） |
| 行を消す | その行を消す（または先頭に `//` を付ける）。全職種の表から消えます |
| 項目の名前を変える | `label` を書き換える |

**この職種だけ変える・足す**（`src/content/ja/recruit/jobs.js` の、その職種の `conditions`）

```js
    conditions: [
      { label: "試用期間", value: "なし" },                          // 共通の「試用期間」の行を、この職種だけ上書きする
      { label: "夜勤手当", value: "深夜（22時〜翌5時）は割増があります" }, // この職種だけの行を足す
    ],
```

- 共通の行と同じ `label` を書くと、**この職種の内容が優先**されます（共通の行は、その職種では出ません）
- 共通の行の**あと**に、職種だけの行が並びます
- 行の順番を変えたいときは、`commonConditions` の中の並びを入れ替えます
- 英語版は、日本語版と同じ順番・同じ件数で書きます（`label` は英語に）

**表示のしかたを変えたい**

- 「勤務条件」「給与」などの行の名前（固定の行）は `src/content/ja/recruit.js` の `jobs.detail`（`location` `salary` `workStyle` `hiringType` `datePosted` `employmentType`）
- 給与の文の形は `jobs.detail.payFormat`

> 給与の行に、年収・月給・年俸は書かないでください（このサイトの規則。書くとビルドが止まります）。昇給・賞与は「昇給あり」のように、金額を書かずに伝えます。

### 11-4. 社員インタビューを足す

**手順1.** `src/content/ja/recruit/interviews.js` を開く（先頭に項目の説明とひな形があります）。

**手順2.** ファイルのいちばん下の `];` の1行上に、次を貼り付けて書き換える。

```js
  {
    initial: "S",                            // 写真がないとき、丸の中に出す文字（1文字）
    color: "#2874a6",                        // その丸の色
    name: "S.T.",                            // 名前（イニシャルが無難）
    role: "駐車場警備員 / 2024年 新卒入社",
    quote: "お客様の「助かりました」が、いちばんのやりがいです。",
    body: "本文。仕事のやりがい、入社前後のこと、これからの目標など。200〜300字くらい。",
  },
```

**手順3.** 英語版 `src/content/en/recruit/interviews.js` にも、**同じ順番・同じ人数**になるよう足す。

**手順4.** `npm run dev:lite` で `/recruit/` を開き、「社員インタビュー」に増えていることを確かめる。

### 11-5. 社員インタビューに顔写真を付ける

1. 正方形に近い写真を `public/images/` に置く（例: `public/images/interview-st.jpg`。目安は 200×200px 以上、200KB 以下）
2. インタビューの項目に `image` を1行足す（日本語・英語の両方）

   ```js
   {
     image: "/images/interview-st.jpg",   // ← 足す。initial と color の代わりに、写真が丸く切り抜かれて出る
     initial: "S",
     ...
   ```

3. `npm run dev:lite` で確かめる

> 写真・名前・コメントは、**必ず本人の許可を取ってから**載せてください。

### 11-6. 社員インタビューを消す・一時的に隠す

- **消す**: その人の `{ ... },` を、日本語・英語の両方から消す（人数が日本語と英語でずれると、ビルドが止まります）
- **一時的に隠す**: `hidden: true,` を1行足す（日本語・英語の両方）。戻すときは、その行を消す
- 全員を消す・隠すと、「社員インタビュー」の欄ごと表示されなくなります

### 11-7. 職種に合わせて、ほかを直す

職種を足す・消すと、次の場所も内容に合わせて見直してください。

| 場所 | 直す内容 |
|------|------|
| `src/content/ja/careers.js`・`en/careers.js` の `workstyle`（向いている職種診断） | `scores` の名前は職種の `slug`。**消した職種の `slug` が残っていても動きますが、診断で選ばれなくなります**。足した職種を診断に出したいときは、`scores` に足し、`reasons` に説明を足す |
| 同じファイルの `apply` | 応募メールの職種の選択肢は、募集職種から自動で作られる（直す必要なし） |
| `src/content/ja/recruit.js` の `hero`・`values` | 求める人物像・キャッチコピーが職種に合っているか |
| `src/content/ja/faq.js` | 採用についてのよくある質問 |
| `src/editions/lite/news/`・`columns/` の記事 | 消した職種（`/recruit/jobs/<slug>/`）へのリンクがあれば。`npm run check:lite` が「リンク切れ」で教えてくれる |

> `check:lite` でリンク切れが出ると、デプロイスクリプトは公開せずに止まります。
