/**
 * GlossaryTermPage.jsx - 用語集の1語ずつのページ（/glossary/:slug/。廉価版のみ）
 *
 * 「1号警備とは」のような検索で見つけてもらうためのページ。
 * 本文・関連する警備サービス・関連する用語を表示する。文言は src/content/{ja,en}/glossary.js。
 */
import { useParams } from "react-router-dom";
import Link from "../../i18n/LocalizedLink";
import PageHead from "../../components/layout/PageHead";
import Breadcrumb from "../../components/layout/Breadcrumb";
import { breadcrumbJsonLd, definedTermJsonLd } from "../../components/layout/seo";
import { localizePath, useLang } from "../../i18n/lang";
import { useContent } from "../../content";
import NotFoundPage from "../errors/NotFoundPage";

export default function GlossaryTermPage() {
  const { slug } = useParams();
  const lang = useLang();
  const all = useContent();
  const t = all.glossary;
  const term = t.items.find((g) => g.slug === slug);
  if (!term) return <NotFoundPage />;

  const L = t.labels;
  const path = localizePath(`/glossary/${term.slug}`, lang);
  const related = term.terms.map((s) => t.items.find((g) => g.slug === s)).filter(Boolean);
  const services = term.services.map((s) => all.services.items.find((x) => x.slug === s)).filter(Boolean);

  return (
    <div className="corp glossary-page">
      <PageHead
        title={lang === "en" ? term.term : `${term.term}とは | ${t.title}`}
        description={term.short}
        type="article"
        jsonLd={[
          definedTermJsonLd({ name: term.term, description: term.short, path, setPath: localizePath("/glossary", lang), lang }),
          breadcrumbJsonLd([
            { name: all.common.breadcrumbTop, path: localizePath("/", lang) },
            { name: t.title, path: localizePath("/glossary", lang) },
            { name: term.term, path },
          ]),
        ]}
      />

      <section className="newsx-hero">
        <div className="corp-container">
          <p className="corp-hero-eyebrow">{t.eyebrow}</p>
          <h1 className="newsx-detail-title">{term.term}</h1>
          {term.reading && <p className="glossary-hero-reading">{term.reading}</p>}
          <p className="newsx-hero-lead">{term.short}</p>
        </div>
      </section>

      <Breadcrumb items={[{ name: t.title, to: "/glossary" }, { name: term.term }]} />

      <section className="corp-section">
        <div className="corp-container svc-narrow">
          {term.body.map((p) => <p key={p} className="svc-text">{p}</p>)}
          <p className="glossary-note">{L.note}</p>

          {services.length > 0 && (
            <>
              <h2 className="case-h2">{L.services}</h2>
              <div className="svc-others">
                {services.map((s) => (
                  <Link key={s.slug} to={`/services/${s.slug}`} className="svc-other">
                    <span className="svc-other-icon" aria-hidden="true">{s.icon}</span>
                    <span className="svc-other-title">{s.title}</span>
                  </Link>
                ))}
              </div>
            </>
          )}

          {related.length > 0 && (
            <>
              <h2 className="case-h2">{L.related}</h2>
              <dl className="glossary-list">
                {related.map((g) => (
                  <div key={g.slug} className="glossary-item">
                    <dt><Link to={`/glossary/${g.slug}`} className="glossary-term">{g.term}</Link></dt>
                    <dd>{g.short}</dd>
                  </div>
                ))}
              </dl>
            </>
          )}

          <div className="news-more">
            <Link to="/glossary" className="news-more-btn">{L.back}</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
