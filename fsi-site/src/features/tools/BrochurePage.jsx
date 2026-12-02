/**
 * BrochurePage.jsx - 会社案内（印刷用。/brochure/。廉価版のみ）
 *
 * 会社概要・事業内容・対応エリア・お問い合わせ先を1ページにまとめる。
 * 「印刷する」でブラウザの印刷画面を開き、「PDF に保存」を選ぶと PDF の会社案内になる。
 * 中身は company-profile.js・services.js・areas.js から自動で作るので、このページの文章を直接書き換える必要はない。
 * 文言は src/content/{ja,en}/tools.js の brochure。
 */
import PageHead from "../../components/layout/PageHead";
import Breadcrumb from "../../components/layout/Breadcrumb";
import { breadcrumbJsonLd, absoluteUrl } from "../../components/layout/seo";
import { localizePath, useLang } from "../../i18n/lang";
import { useContent } from "../../content";
import profile, { formatAddress, formatFoundingDate } from "../../content/company-profile";

export default function BrochurePage() {
  const lang = useLang();
  const all = useContent();
  const t = all.tools.brochure;
  const pick = (v) => (v && typeof v === "object" ? v[lang] || v.ja : v);
  const rep = pick(profile.representative);
  const site = absoluteUrl(localizePath("/", lang));

  const rows = [
    [t.rows.name, pick(profile.legalName)],
    [t.rows.representative, `${rep.title} ${rep.name}`],
    [t.rows.founded, formatFoundingDate(profile, lang)],
    [t.rows.capital, pick(profile.capital)],
    [t.rows.employees, pick(profile.employees)],
    [t.rows.license, pick(profile.securityLicense)],
    [t.rows.address, formatAddress(profile, lang)],
  ];

  return (
    <div className="corp brochure-page">
      <PageHead
        title={t.title}
        description={t.description}
        jsonLd={breadcrumbJsonLd([
          { name: all.common.breadcrumbTop, path: localizePath("/", lang) },
          { name: all.tools.downloads.title, path: localizePath("/downloads", lang) },
          { name: t.title, path: localizePath("/brochure", lang) },
        ])}
      />
      <Breadcrumb items={[{ name: all.tools.downloads.title, to: "/downloads" }, { name: t.title }]} />

      <div className="brochure-toolbar no-print">
        <div className="corp-container">
          <button type="button" className="hero-v2-btn hero-v2-btn-primary" onClick={() => window.print()}>{t.print}</button>
          <p className="tool-hint">{t.printNote}</p>
        </div>
      </div>

      <article className="brochure">
        <header className="brochure-head">
          <p className="brochure-eyebrow">{t.eyebrow}</p>
          <p className="brochure-logo">{profile.brand.main} <span>{profile.brand.accent}</span></p>
          <h1 className="brochure-title">{pick(profile.legalName)} {t.title}</h1>
          <p className="brochure-tagline">{t.tagline}</p>
        </header>

        <section className="brochure-section">
          <h2 className="brochure-h2">{t.overview}</h2>
          <dl className="brochure-table">
            {rows.map(([label, value]) => (
              <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
            ))}
          </dl>
        </section>

        <section className="brochure-section">
          <h2 className="brochure-h2">{t.services}</h2>
          <ul className="brochure-services">
            {all.services.items.map((s) => (
              <li key={s.slug}>
                <span className="brochure-service-title"><span aria-hidden="true">{s.icon}</span> {s.title}</span>
                <span className="brochure-service-text">{s.summary}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="brochure-section">
          <h2 className="brochure-h2">{t.areas}</h2>
          <p className="brochure-text">{all.areas.lead}</p>
          <ul className="brochure-areas">
            {all.areas.items.map((a) => (
              <li key={a.slug}><strong>{a.name}</strong> {a.office.name}</li>
            ))}
          </ul>
        </section>

        <section className="brochure-section">
          <h2 className="brochure-h2">{t.contact}</h2>
          <dl className="brochure-table">
            <div><dt>{t.phone}</dt><dd>{lang === "en" ? `${profile.phoneIntl} (${pick(profile.businessHours)})` : `${profile.phone}（${pick(profile.businessHours)}）`}</dd></div>
            <div><dt>{t.mail}</dt><dd>{profile.email}</dd></div>
            {site && <div><dt>{t.web}</dt><dd>{site}</dd></div>}
          </dl>
        </section>
      </article>
    </div>
  );
}
