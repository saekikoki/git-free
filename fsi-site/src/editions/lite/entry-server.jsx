/**
 * entry-server.jsx - 廉価版の「事前HTML化（プリレンダリング）」用の入口
 *
 * ブラウザでは使わない。npm run build:lite の途中で Node.js から呼ばれ、
 * ページを1枚ずつ HTML の文字列にする（scripts/lite/prerender.mjs が使う）。
 *
 * 事前HTML化すると、
 *   - 検索エンジンや SNS が、ページごとのタイトル・説明・本文を読める
 *   - /company/ などを直接開いても HTTP 200 で返る（404 にならない）
 *   - JavaScript の読み込み前から中身が表示されるので、表示が速く感じる
 */
/* eslint-disable react-refresh/only-export-components -- 画面ではなくビルド用の関数をまとめたファイルのため */
import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import App from "./App";
import { PAGE_PATHS, enPath } from "./routes";
import { PAGE_ENTRIES } from "./pageEntries";
import { collections, newsErrors } from "./newsLoader";
import { SITE_URL, LANGS, FEATURES, NOINDEX_ALL, CSP_EXTRA } from "./config";
import { getContent, loadContent } from "../../content";
import profile from "../../content/company-profile";

/** 全ページのプログラム・全言語の文言・全記事の本文を読み込む（HTML を作る前に1回だけ呼ぶ） */
export async function preloadAll() {
  await Promise.all(Object.values(PAGE_ENTRIES).map((entry) => entry.load()));
  for (const lang of LANGS) {
    await loadContent(lang);
    await Promise.all(Object.values(collections).map((c) => c.loadAll(lang)));
  }
}

/** 指定した URL のページを HTML 文字列にする */
export function render(url) {
  return renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </StrictMode>
  );
}

/**
 * 文言ファイルの書き間違いを調べる（ビルドの途中で prerender.mjs が呼ぶ。1つでもあればビルドを止める）
 *   - 一覧の項目（事業内容・導入事例・募集職種・対応エリア・用語集）の slug の形・重複
 *   - 日本語と英語で slug がそろっているか
 *   - 募集職種の必須項目、社員インタビューの人数
 */
export function getContentErrors() {
  const errors = [];
  const SLUG_RE = /^[a-z0-9][a-z0-9-]*$/;
  const lists = {
    "事業内容（src/content/*/services.js）": (c) => c.services.items,
    "導入事例（src/content/*/cases.js）": (c) => c.cases.items,
    "募集職種（src/content/*/recruit/jobs.js）": (c) => c.recruit.jobs.items,
    "対応エリア（src/content/*/areas.js）": (c) => c.areas.items,
    "用語集（src/content/*/glossary.js）": (c) => c.glossary.items,
  };

  for (const [label, pick] of Object.entries(lists)) {
    const bySlug = {};
    for (const lang of LANGS) {
      const slugs = pick(getContent(lang)).map((item) => item.slug);
      bySlug[lang] = slugs;
      const seen = new Set();
      for (const slug of slugs) {
        if (!SLUG_RE.test(String(slug))) errors.push(`${label} [${lang}]: slug「${slug}」は、半角英小文字・数字・ハイフンだけで書いてください`);
        if (seen.has(slug)) errors.push(`${label} [${lang}]: slug「${slug}」が重複しています`);
        seen.add(slug);
      }
    }
    for (const lang of LANGS.filter((l) => l !== "ja")) {
      const missing = bySlug.ja.filter((s) => !bySlug[lang].includes(s));
      const extra = bySlug[lang].filter((s) => !bySlug.ja.includes(s));
      if (missing.length) errors.push(`${label}: 日本語にあって ${lang} にない slug → ${missing.join(", ")}`);
      if (extra.length) errors.push(`${label}: ${lang} にあって日本語にない slug → ${extra.join(", ")}`);
    }
  }

  // 募集職種の必須項目
  const JOB_REQUIRED = ["slug", "category", "title", "desc", "employmentType", "datePosted", "responsibilities", "requirements"];
  const EMPLOYMENT = ["FULL_TIME", "PART_TIME", "CONTRACTOR", "INTERN"];
  for (const lang of LANGS) {
    for (const job of getContent(lang).recruit.jobs.items) {
      const where = `募集職種「${job.slug || job.title || "?"}」[${lang}]`;
      for (const key of JOB_REQUIRED) {
        const v = job[key];
        if (v == null || v === "" || (Array.isArray(v) && v.length === 0)) errors.push(`${where}: ${key} がありません`);
      }
      if (!Array.isArray(job.types) || job.types.length === 0) errors.push(`${where}: types（採用区分）がありません`);
      if (job.employmentType && !EMPLOYMENT.includes(job.employmentType)) {
        errors.push(`${where}: employmentType は ${EMPLOYMENT.join(" / ")} のどれかにしてください（今: ${job.employmentType}）`);
      }
      // このサイトは日給制。年収（salary）は使わず、日給（dailyPay）で書く
      if ("salary" in job) errors.push(`${where}: salary（年収）は使えません。このサイトは日給制なので、dailyPay: { min: 10000, max: 14000 } のように日給で書いてください`);
      if (job.dailyPay && !(Number.isFinite(job.dailyPay.min) && Number.isFinite(job.dailyPay.max) && job.dailyPay.min <= job.dailyPay.max)) {
        errors.push(`${where}: dailyPay は { min: 数字, max: 数字 } で、min が max 以下になるように書いてください（金額は "" で囲まず、カンマも付けない）`);
      }
      if (job.conditions && !(Array.isArray(job.conditions) && job.conditions.every((c) => c && c.label && c.value))) {
        errors.push(`${where}: conditions は { label: "項目名", value: "内容" } を並べて書いてください（label と value は両方必要）`);
      }
      for (const key of ["datePosted", "validThrough"]) {
        if (job[key] && !/^\d{4}-\d{2}-\d{2}$/.test(job[key])) errors.push(`${where}: ${key} は 2025-07-01 の形式で書いてください（今: ${job[key]}）`);
      }
      for (const f of job.dayFlow || []) {
        if (!/^\d{1,2}:\d{2}$/.test(f.time || "")) errors.push(`${where}: dayFlow の time は 8:30 の形式で書いてください（今: ${f.time}）`);
      }
    }
  }

  // 全職種共通の勤務条件の行（日本語と英語で同じ件数にする）
  const common = LANGS.map((l) => getContent(l).recruit.jobs.commonConditions || []);
  if (new Set(common.map((c) => c.length)).size > 1) {
    errors.push(`共通の勤務条件（src/content/*/recruit.js の jobs.commonConditions）の行数が、言語で違います（${LANGS.map((l, i) => `${l}: ${common[i].length}行`).join("、")}）`);
  }
  for (const [i, lang] of LANGS.entries()) {
    for (const c of common[i]) {
      if (!c || !c.label || !c.value) errors.push(`共通の勤務条件 [${lang}]: { label: "項目名", value: "内容" } の形で、両方を書いてください`);
    }
  }

  // ★ サイト全体の規則: このサイトは日給制。年収・月給・年俸は、どの文言にも書かない
  const FORBIDDEN_PAY = /年収|年俸|月給|annual (salary|income|pay)|yearly (salary|income|pay)|monthly salary/i;
  const scan = (value, where) => {
    if (typeof value === "string") {
      const m = value.match(FORBIDDEN_PAY);
      if (m) errors.push(`${where}: 「${m[0]}」は書けません（このサイトは日給制です。給与は日給で書いてください）→ ${value.slice(0, 40)}`);
    } else if (Array.isArray(value)) {
      value.forEach((v, i) => scan(v, `${where}[${i}]`));
    } else if (value && typeof value === "object") {
      for (const [k, v] of Object.entries(value)) scan(v, `${where}.${k}`);
    }
  };
  for (const lang of LANGS) scan(getContent(lang), `文言 [${lang}]`);

  // 社員インタビューの人数（日本語と英語で同じにする）
  const counts = LANGS.map((l) => getContent(l).recruit.interviews.items.length);
  if (new Set(counts).size > 1) {
    errors.push(`社員インタビューの人数が言語で違います（${LANGS.map((l, i) => `${l}: ${counts[i]}人`).join("、")}）。src/content/*/recruit/interviews.js を見直してください`);
  }
  for (const lang of LANGS) {
    for (const p of getContent(lang).recruit.interviews.items) {
      for (const key of ["name", "role", "quote", "body"]) {
        if (!p[key]) errors.push(`社員インタビュー「${p.name || "?"}」[${lang}]: ${key} がありません`);
      }
    }
  }
  return errors;
}

/** :slug を持つページの slug の一覧（事業内容・導入事例・募集職種） */
function itemSlugs(name, lang) {
  const c = getContent(lang);
  const list = {
    services: c.services.items,
    cases: c.cases.items,
    jobs: c.recruit.jobs.items,
    areas: c.areas.items,
    glossary: c.glossary.items,
  }[name] || [];
  return list.map((item) => item.slug);
}

/**
 * 書き出すページの一覧。
 *   url        … ページのURL（末尾は /）
 *   lang       … 言語
 *   base       … 日本語版のURL（hreflang に使う）
 *   langs      … このページがある言語（英語版のない記事は ["ja"]）
 *   sitemap    … sitemap.xml に載せるか
 *   file       … ページのプログラム（先読み設定に使う）
 *   bodyFile   … 記事の本文ファイル（先読み設定に使う）
 *   sources    … 更新日の計算に使うファイル
 *   dates      … 更新日の候補（記事の日付など）
 */
export function getPrerenderRoutes() {
  const routes = [];
  const profileFile = "src/content/company-profile.js";
  const slash = (p) => (p.endsWith("/") ? p : `${p}/`);

  for (const lang of LANGS) {
    const toLang = (p) => slash(lang === "en" ? enPath(p) : p);
    const contentFiles = (names = []) => [profileFile, ...names.map((n) => `src/content/${lang}/${n}.js`)];

    for (const page of PAGE_PATHS) {
      if (page.feature && !FEATURES[page.feature]) continue;
      const common = { lang, file: page.file, sitemap: page.sitemap !== false };

      if (page.collection) {
        // 記事ページ: 英語ページは英語版のある記事だけ作る
        for (const item of collections[page.collection].items) {
          if (lang === "en" && !item.en) continue;
          const base = page.path.replace(":sk", item.SK);
          const dir = `src/editions/lite/${page.collection}`;
          routes.push({
            ...common,
            url: toLang(base),
            base: slash(base),
            langs: item.en ? ["ja", "en"] : ["ja"],
            bodyFile: `${dir}/${item.SK}${lang === "en" ? ".en" : ""}.md`,
            sources: [],
            dates: [item.updated || item.publishedAt],
          });
        }
        continue;
      }

      if (page.items) {
        for (const slug of itemSlugs(page.items, lang)) {
          const base = page.path.replace(":slug", slug);
          routes.push({ ...common, url: toLang(base), base: slash(base), langs: LANGS, sources: contentFiles(page.content), dates: [] });
        }
        continue;
      }

      // 一覧ページは、いちばん新しい記事の日付も更新日の候補にする
      const dates = (page.collections || [])
        .filter((k) => collections[k] && (k !== "columns" || FEATURES.columns))
        .map((k) => collections[k].items[0])
        .filter(Boolean)
        .map((item) => item.updated || item.publishedAt);
      routes.push({ ...common, url: toLang(page.path), base: slash(page.path), langs: LANGS, sources: contentFiles(page.content), dates });
    }
  }

  // 存在しないURL用のページ（dist-lite/404.html になる）
  routes.push({ url: "/404", lang: "ja", sitemap: false, file: null, outFile: "404.html", langs: ["ja"], sources: [], dates: [] });
  return routes;
}

/** RSS フィード用の記事一覧（言語ごと。英語のフィードは英語版のある記事だけ） */
export function getFeedData(lang) {
  const t = getContent(lang).common;
  return {
    title: `${t.siteName} ${t.news.heading}`,
    description: t.news.description,
    items: collections.news.items
      .filter((a) => lang !== "en" || a.en)
      .map((a) => {
        const n = lang === "en" ? { ...a, ...a.en } : a;
        return {
          slug: a.SK,
          title: n.title,
          date: a.publishedAt,
          category: (t.news.categories || {})[a.category] || a.category,
          description: n.summary || n.excerpt || "",
        };
      }),
  };
}

/** アプリとしてホーム画面に追加するときの設定（PWA の manifest.webmanifest の中身） */
export function getWebManifest() {
  const t = getContent("ja").common;
  return {
    name: t.siteName,
    short_name: profile.brand.main,
    description: t.defaultDescription,
    lang: "ja",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#0b2a42",
    theme_color: "#0b2a42",
    icons: [{ src: "/favicon.svg", sizes: "any", type: "image/svg+xml", purpose: "any" }],
  };
}

export { SITE_URL, LANGS, NOINDEX_ALL, FEATURES, CSP_EXTRA, newsErrors };
