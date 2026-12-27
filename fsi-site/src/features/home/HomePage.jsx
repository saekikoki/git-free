/**
 * HomePage.jsx - トップページ
 *
 * 構成:
 *   1. Hero        … メインビジュアル
 *   2. Services    … 事業内容（各事業の詳細ページへ）
 *   3. NewsSection … 最新ニュース（薄グレー背景で区切る）
 *   4. Achievements… 実績紹介（KPI + 導入事例カルーセル）
 *   5. コラム      … 最新コラム3件（廉価版のみ）
 *   廉価版では、事業内容の下に「お役立ちツール」、実績紹介の下に「管制センター」（ControlCenter）も表示する
 *
 * 検索エンジン向けに、会社情報（Organization）とサイト情報（WebSite）の構造化データを出力する。
 */
import Hero from "./Hero";
import Services from "./Services";
import News from "../news/NewsSection";
import Achievements from "./Achievements";
import PageHead from "../../components/layout/PageHead";
import { organizationJsonLd, websiteJsonLd } from "../../components/layout/seo";
import ControlCenter from "./ControlCenter";
import Link from "../../i18n/LocalizedLink";
import { useLang } from "../../i18n/lang";
import { useContent } from "../../content";
import { FEATURES } from "@edition/config";

/** お役立ちツールへの入口（料金シミュレーター・診断・対応エリア・資料。廉価版のみ） */
function HomeTools({ t }) {
  // オフにした機能のカードは出さない。カードが1枚もなければ、この欄ごと出さない
  const items = t.items.filter((item) => !item.feature || FEATURES[item.feature]);
  if (items.length === 0) return null;
  return (
    <section className="home-tools" aria-labelledby="home-tools-title">
      <div className="corp-container">
        <div className="corp-section-head">
          <p className="corp-eyebrow">{t.eyebrow}</p>
          <h2 id="home-tools-title" className="corp-h2">{t.title}</h2>
          <p className="corp-section-sub">{t.sub}</p>
        </div>
        <div className="tool-cards">
          {items.map((item) => (
            <Link key={item.to} to={item.to} className="tool-card">
              <span className="tool-card-icon" aria-hidden="true">{item.icon}</span>
              <span className="tool-card-title">{item.title}</span>
              <span className="tool-card-text">{item.text}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  const lang = useLang();
  const t = useContent();
  const description = t.home.description;

  return (
    <>
      <PageHead
        fullTitle={t.home.title}
        description={description}
        jsonLd={[organizationJsonLd({ description, lang }), websiteJsonLd(lang)]}
      />
      {/* ページの見出し（h1）は Hero の中にある */}
      <Hero />
      <Services />
      {t.home.tools && <HomeTools t={t.home.tools} />}
      <section id="news" className="home-news-wrap">
        <News />
      </section>
      <Achievements />
      {FEATURES.controlCenter && <ControlCenter />}
      {FEATURES.columns && (
        <section id="columns" className="home-news-wrap home-columns-wrap">
          <News kind="columns" max={3} heading={t.home.columns.heading} />
        </section>
      )}
    </>
  );
}
