/**
 * AreaDetailPage.jsx - 対応エリアの地域ごとのページ（/areas/:slug/。廉価版のみ）
 *
 * 「堺市 警備」のような地域名での検索で見つけてもらうためのページ。
 * 構成: 概要 / 担当の営業所・主な対応地域・緊急時の対応 / この地域の特徴 / 対応している警備 /
 *       この地域での主な実績 / よくあるご質問 / ほかの対応エリア / お問い合わせ
 * 文言は src/content/{ja,en}/areas.js（警備は services.js、実績は cases.js）。
 * 検索エンジン向けに、地域を指定したサービス・パンくず・FAQ の構造化データを出力する。
 */
import { useParams } from "react-router-dom";
import Link from "../../i18n/LocalizedLink";
import PageHead from "../../components/layout/PageHead";
import Breadcrumb from "../../components/layout/Breadcrumb";
import { breadcrumbJsonLd, serviceJsonLd } from "../../components/layout/seo";
import { localizePath, useLang } from "../../i18n/lang";
import { useContent } from "../../content";
import { FEATURES } from "@edition/config";
import NotFoundPage from "../errors/NotFoundPage";
import CaseCard from "../cases/CaseCard";
import JapanTileMap from "./JapanTileMap";

export default function AreaDetailPage() {
  const { slug } = useParams();
  const lang = useLang();
  const all = useContent();
  const t = all.areas;
  const area = t.items.find((a) => a.slug === slug);
  if (!area) return <NotFoundPage />;

  const L = t.labels;
  const path = localizePath(`/areas/${area.slug}`, lang);
  const services = area.services.map((s) => all.services.items.find((x) => x.slug === s)).filter(Boolean);
  const cases = area.cases.map((c) => all.cases.items.find((x) => x.slug === c)).filter(Boolean);
  const others = t.items.filter((a) => a.slug !== area.slug);

  const faqJsonLd = area.faq.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: area.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      }
    : null;

  return (
    <div className="corp svc area-page">
      <PageHead
        title={area.title}
        description={area.summary}
        jsonLd={[
          serviceJsonLd({
            name: area.title,
            description: area.lead,
            path,
            serviceType: services.map((s) => s.title).join(", "),
            areaServed: { "@type": "AdministrativeArea", name: area.name },
          }),
          breadcrumbJsonLd([
            { name: all.common.breadcrumbTop, path: localizePath("/", lang) },
            { name: t.title, path: localizePath("/areas", lang) },
            { name: area.title, path },
          ]),
          faqJsonLd,
        ]}
      />

      <section className="newsx-hero">
        <div className="corp-container">
          <p className="corp-hero-eyebrow">{t.eyebrow}</p>
          <h1 className="newsx-hero-title">{area.title}</h1>
          <p className="newsx-hero-lead svc-hero-lead">{area.lead}</p>
        </div>
      </section>

      <Breadcrumb items={[{ name: t.title, to: "/areas" }, { name: area.title }]} />

      <section className="corp-section">
        <div className="corp-container area-overview">
          <dl className="corp-profile">
            <div className="corp-profile-row"><dt>{L.office}</dt><dd>{area.office.name}<br />{area.office.address}</dd></div>
            <div className="corp-profile-row">
              <dt>{L.cities}</dt>
              <dd><ul className="area-cities">{area.cities.map((c) => <li key={c}>{c}</li>)}</ul></dd>
            </div>
            <div className="corp-profile-row"><dt>{L.response}</dt><dd>{area.response}</dd></div>
          </dl>
          <div className="area-mini-map">
            <JapanTileMap areas={t.items} partial={t.partial} title={t.mapTitle} current={area.pref} />
          </div>
        </div>
      </section>

      <section className="corp-section corp-section--gray">
        <div className="corp-container svc-narrow">
          <div className="corp-section-head"><h2 className="corp-h2">{L.features}</h2></div>
          {area.features.map((p) => <p key={p} className="svc-text">{p}</p>)}
        </div>
      </section>

      <section className="corp-section">
        <div className="corp-container">
          <div className="corp-section-head"><h2 className="corp-h2">{L.services}</h2></div>
          <div className="svc-others">
            {services.map((s) => (
              <Link key={s.slug} to={`/services/${s.slug}`} className="svc-other">
                <span className="svc-other-icon" aria-hidden="true">{s.icon}</span>
                <span className="svc-other-title">{s.title}</span>
                <span className="svc-other-text">{s.summary}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {FEATURES.cases && cases.length > 0 && (
        <section className="corp-section corp-section--gray">
          <div className="corp-container">
            <div className="corp-section-head"><h2 className="corp-h2">{L.cases}</h2></div>
            <div className="case-grid">
              {cases.map((c) => <CaseCard key={c.slug} item={c} more={all.cases.more} />)}
            </div>
          </div>
        </section>
      )}

      {area.faq.length > 0 && (
        <section className="corp-section">
          <div className="corp-container svc-narrow">
            <div className="corp-section-head"><h2 className="corp-h2">{L.faq}</h2></div>
            <div className="faq-list">
              {area.faq.map((f) => (
                <details key={f.q} className="faq-item">
                  <summary className="faq-q">
                    <span className="faq-mark" aria-hidden="true">Q</span>
                    <span className="faq-q-text">{f.q}</span>
                    <span />
                  </summary>
                  <div className="faq-a">
                    <span className="faq-mark faq-mark-a" aria-hidden="true">A</span>
                    <p>{f.a}</p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ほかの対応エリア（対応エリアが1つだけのときは出さない） */}
      {others.length > 0 && (
      <section className="corp-section corp-section--gray">
        <div className="corp-container">
          <div className="corp-section-head"><h2 className="corp-h2">{L.others}</h2></div>
          <div className="svc-others">
            {others.map((a) => (
              <Link key={a.slug} to={`/areas/${a.slug}`} className="svc-other">
                <span className="svc-other-title">{a.title}</span>
                <span className="svc-other-text">{a.summary}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      )}

      <section className="recruit-cta">
        <div className="corp-container">
          <h2 className="recruit-cta-title">{L.ctaTitle(area.name)}</h2>
          <p className="recruit-cta-text">{L.ctaText}</p>
          <div className="recruit-cta-actions">
            {FEATURES.estimate && <Link to="/estimate" className="hero-v2-btn hero-v2-btn-primary">{L.ctaEstimate}</Link>}
            <Link to="/contact" className="hero-v2-btn hero-v2-btn-ghost">{L.ctaContact}</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
