/**
 * QualificationsPage.jsx - 資格取得支援（/recruit/qualifications/。廉価版のみ）
 *
 * 支援の内容・取得を支援している資格・検定の取り方・キャリアの例を紹介する。
 * 文言は src/content/{ja,en}/careers.js の qualifications。
 */
import Link from "../../i18n/LocalizedLink";
import PageHead from "../../components/layout/PageHead";
import PageHero from "../../components/layout/PageHero";
import Breadcrumb from "../../components/layout/Breadcrumb";
import { breadcrumbJsonLd } from "../../components/layout/seo";
import { localizePath, useLang } from "../../i18n/lang";
import { useContent } from "../../content";

export default function QualificationsPage() {
  const lang = useLang();
  const all = useContent();
  const t = all.careers.qualifications;

  return (
    <div className="corp tools-page">
      <PageHead
        title={t.title}
        description={t.description}
        jsonLd={breadcrumbJsonLd([
          { name: all.common.breadcrumbTop, path: localizePath("/", lang) },
          { name: all.recruit.title, path: localizePath("/recruit", lang) },
          { name: t.title, path: localizePath("/recruit/qualifications", lang) },
        ])}
      />
      <PageHero eyebrow={t.eyebrow} title={t.title} lead={t.lead} />
      <Breadcrumb items={[{ name: all.recruit.title, to: "/recruit" }, { name: t.title }]} />

      <section className="corp-section">
        <div className="corp-container">
          <div className="corp-section-head"><h2 className="corp-h2">{t.supportTitle}</h2></div>
          <div className="svc-features">
            {t.support.map((s) => (
              <div key={s.title} className="svc-feature">
                <span className="svc-feature-num" aria-hidden="true">{s.icon}</span>
                <h3 className="svc-feature-title">{s.title}</h3>
                <p className="svc-feature-text">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="corp-section corp-section--gray">
        <div className="corp-container svc-narrow">
          <div className="corp-section-head"><h2 className="corp-h2">{t.listTitle}</h2></div>
          <ul className="qual-list">
            {t.items.map((q) => (
              <li key={q.name} className="qual-item">
                <div className="qual-head">
                  <h3 className="qual-name">{q.name}</h3>
                  {q.allowance && <span className="qual-badge">{t.allowance}</span>}
                </div>
                <p className="qual-text">{q.text}</p>
              </li>
            ))}
          </ul>

          <h3 className="case-h2">{t.howTitle}</h3>
          <ol className="svc-checklist qual-how">
            {t.how.map((h) => <li key={h}>{h}</li>)}
          </ol>
          <p className="tool-hint">{t.howNote}</p>
        </div>
      </section>

      <section className="corp-section">
        <div className="corp-container">
          <div className="corp-section-head"><h2 className="corp-h2">{t.pathTitle}</h2></div>
          <ol className="svc-process">
            {t.path.map((p, i) => (
              <li key={p.title} className="svc-process-step">
                <span className="svc-process-num">{i + 1}</span>
                <h3 className="svc-process-title">{p.title}</h3>
                <p className="svc-process-text">{p.text}</p>
              </li>
            ))}
          </ol>
          <p className="tool-hint qual-note">{t.note}</p>
        </div>
      </section>

      <section className="recruit-cta">
        <div className="corp-container">
          <div className="recruit-cta-actions">
            <Link to="/recruit" className="hero-v2-btn hero-v2-btn-primary">{t.toJobs}</Link>
            <Link to="/recruit/salary" className="hero-v2-btn hero-v2-btn-ghost">{t.toSalary}</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
