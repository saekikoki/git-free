/**
 * DownloadsPage.jsx - 資料ダウンロード（/downloads/。廉価版のみ）
 *
 * 1. 会社案内（Web 版）… /brochure/ を開いて、ブラウザの印刷で PDF に保存できる
 * 2. PDF の資料      … src/editions/lite/downloads/ に置いた PDF（../../editions/lite/downloadFiles.js）
 * 文言は src/content/{ja,en}/tools.js の downloads。
 */
import Link from "../../i18n/LocalizedLink";
import PageHead from "../../components/layout/PageHead";
import PageHero from "../../components/layout/PageHero";
import Breadcrumb from "../../components/layout/Breadcrumb";
import { breadcrumbJsonLd } from "../../components/layout/seo";
import { localizePath, useLang } from "../../i18n/lang";
import { useContent } from "../../content";
import { downloadFiles } from "../../editions/lite/downloadFiles";

export default function DownloadsPage() {
  const lang = useLang();
  const all = useContent();
  const t = all.tools.downloads;

  return (
    <div className="corp tools-page">
      <PageHead
        title={t.title}
        description={t.description}
        jsonLd={breadcrumbJsonLd([
          { name: all.common.breadcrumbTop, path: localizePath("/", lang) },
          { name: t.title, path: localizePath("/downloads", lang) },
        ])}
      />
      <PageHero eyebrow={t.eyebrow} title={t.title} lead={t.lead} />
      <Breadcrumb items={[{ name: t.title }]} />

      <section className="corp-section">
        <div className="corp-container svc-narrow">
          <ul className="dl-list">
            <li className="dl-item">
              <span className="dl-icon" aria-hidden="true">🏢</span>
              <div className="dl-body">
                <h2 className="dl-title">{t.brochureTitle}</h2>
                <p className="dl-text">{t.brochureText}</p>
              </div>
              <Link to="/brochure" className="hero-v2-btn hero-v2-btn-primary">{t.brochureButton}</Link>
            </li>
            {downloadFiles.map((f) => {
              const info = t.files[f.key] || { title: f.file, text: "" };
              return (
                <li key={f.key} className="dl-item">
                  <span className="dl-icon" aria-hidden="true">📄</span>
                  <div className="dl-body">
                    <h2 className="dl-title">{info.title} <span className="dl-format">{t.format}</span></h2>
                    {info.text && <p className="dl-text">{info.text}</p>}
                  </div>
                  <a href={f.url} download={f.file} className="contact-mail-btn">{t.download}</a>
                </li>
              );
            })}
          </ul>

          <div className="faq-contact">
            <p>{t.contactLead}</p>
            <Link to="/contact" className="contact-mail-btn">{t.contactButton}</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
