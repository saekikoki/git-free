/**
 * GlossaryPage.jsx - 警備の用語集の一覧（/glossary/。廉価版のみ）
 *
 * 入力欄に文字を入れると、用語・読み方・説明で絞り込む（ブラウザの中だけで行う）。
 * 1語ずつの詳細ページは GlossaryTermPage.jsx。文言は src/content/{ja,en}/glossary.js。
 */
import { useId, useState } from "react";
import Link from "../../i18n/LocalizedLink";
import PageHead from "../../components/layout/PageHead";
import PageHero from "../../components/layout/PageHero";
import Breadcrumb from "../../components/layout/Breadcrumb";
import { breadcrumbJsonLd, definedTermSetJsonLd } from "../../components/layout/seo";
import { localizePath, useLang } from "../../i18n/lang";
import { useContent } from "../../content";

/** 比べやすいように文字をそろえる（全角英数→半角、大文字→小文字） */
const normalize = (text) => String(text || "").normalize("NFKC").toLowerCase();

export default function GlossaryPage() {
  const lang = useLang();
  const all = useContent();
  const t = all.glossary;
  const [query, setQuery] = useState("");
  const inputId = useId();

  const words = normalize(query).split(/\s+/).filter(Boolean);
  const items = t.items.filter((g) => {
    const text = normalize(`${g.term} ${g.reading} ${g.short}`);
    return words.every((w) => text.includes(w));
  });

  return (
    <div className="corp glossary-page">
      <PageHead
        title={t.title}
        description={t.description}
        jsonLd={[
          definedTermSetJsonLd({
            name: t.title,
            description: t.description,
            path: localizePath("/glossary", lang),
            lang,
            terms: t.items.map((g) => ({ name: g.term, description: g.short, path: localizePath(`/glossary/${g.slug}`, lang) })),
          }),
          breadcrumbJsonLd([
            { name: all.common.breadcrumbTop, path: localizePath("/", lang) },
            { name: t.title, path: localizePath("/glossary", lang) },
          ]),
        ]}
      />
      <PageHero eyebrow={t.eyebrow} title={t.title} lead={t.lead} />
      <Breadcrumb items={[{ name: t.title }]} />

      <section className="corp-section">
        <div className="corp-container svc-narrow">
          <div className="glossary-filter" role="search">
            <label htmlFor={inputId} className="tool-label">{t.filterLabel}</label>
            <input
              id={inputId}
              type="search"
              className="tool-input"
              value={query}
              placeholder={t.filterPlaceholder}
              onChange={(e) => setQuery(e.target.value)}
            />
            <p className="recruit-job-count" aria-live="polite">{t.count(items.length)}</p>
          </div>

          {items.length === 0 ? (
            <p className="newsx-empty">{t.noMatch}</p>
          ) : (
            <dl className="glossary-list">
              {items.map((g) => (
                <div key={g.slug} className="glossary-item">
                  <dt>
                    <Link to={`/glossary/${g.slug}`} className="glossary-term">{g.term}</Link>
                    {g.reading && <span className="glossary-reading">{g.reading}</span>}
                  </dt>
                  <dd>{g.short}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </section>
    </div>
  );
}
