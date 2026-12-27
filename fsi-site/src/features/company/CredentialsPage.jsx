/**
 * CredentialsPage.jsx - 認定・資格・保険（/company/credentials/。廉価版のみ）
 *
 * 警備業の認定、営業所、有資格者の人数、加入している保険、認証・所属団体、教育の体制を一覧にする。
 * 認定番号は src/content/company-profile.js の securityLicense、
 * それ以外の文言は src/content/{ja,en}/credentials.js。
 */
import Link from "../../i18n/LocalizedLink";
import PageHead from "../../components/layout/PageHead";
import PageHero from "../../components/layout/PageHero";
import Breadcrumb from "../../components/layout/Breadcrumb";
import { breadcrumbJsonLd } from "../../components/layout/seo";
import { localizePath, useLang } from "../../i18n/lang";
import { useContent } from "../../content";
import profile from "../../content/company-profile";
import { FEATURES } from "@edition/config";
import LicenseImage from "../../components/ui/LicenseImage";

export default function CredentialsPage() {
  const lang = useLang();
  const all = useContent();
  const t = all.credentials;
  const companyTitle = all.company.title;

  return (
    <div className="corp credentials-page">
      <PageHead
        title={t.title}
        description={t.description}
        jsonLd={breadcrumbJsonLd([
          { name: all.common.breadcrumbTop, path: localizePath("/", lang) },
          { name: companyTitle, path: localizePath("/company", lang) },
          { name: t.title, path: localizePath("/company/credentials", lang) },
        ])}
      />
      <PageHero eyebrow={t.eyebrow} title={t.title} lead={t.lead} />
      <Breadcrumb items={[{ name: companyTitle, to: "/company" }, { name: t.title }]} />

      <section className="corp-section">
        <div className="corp-container svc-narrow">
          <p className="cred-asof">{t.asOf}</p>

          <h2 className="case-h2">{t.licenseTitle}</h2>
          <div className="cred-license">
            <span className="cred-license-icon" aria-hidden="true">🛡️</span>
            <div>
              <p className="cred-license-number">{profile.securityLicense[lang] || profile.securityLicense.ja}</p>
              <p className="cred-license-text">{t.licenseText}</p>
            </div>
          </div>
          {/* 認定証の画像（company-profile.js の securityLicenseImage。未設定なら何も出ない） */}
          <LicenseImage className="license-image--large" />

          <h2 className="case-h2">{t.officesTitle}</h2>
          <dl className="corp-profile">
            {t.offices.map((o) => (
              <div key={o.name} className="corp-profile-row"><dt>{o.name}</dt><dd>{o.address}</dd></div>
            ))}
          </dl>

          <h2 className="case-h2">{t.staffTitle}</h2>
          <div className="cred-table-wrap">
            <table className="cred-table">
              <thead>
                <tr><th scope="col">{t.staffHead.name}</th><th scope="col">{t.staffHead.count}</th></tr>
              </thead>
              <tbody>
                {t.staff.map((s) => (
                  <tr key={s.name}><th scope="row">{s.name}</th><td>{s.count}{t.countUnit}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="tool-hint">{t.staffNote}</p>

          <h2 className="case-h2">{t.insuranceTitle}</h2>
          <div className="cred-table-wrap">
            <table className="cred-table">
              <thead>
                <tr><th scope="col">{t.insuranceHead.name}</th><th scope="col">{t.insuranceHead.text}</th><th scope="col">{t.insuranceHead.limit}</th></tr>
              </thead>
              <tbody>
                {t.insurance.map((s) => (
                  <tr key={s.name}><th scope="row">{s.name}</th><td>{s.text}</td><td>{s.limit}</td></tr>
                ))}
              </tbody>
            </table>
          </div>

          <h2 className="case-h2">{t.otherTitle}</h2>
          <ul className="svc-checklist">
            {t.others.map((o) => (
              <li key={o.name}><strong>{o.name}</strong><br />{o.text}</li>
            ))}
          </ul>

          <h2 className="case-h2">{t.educationTitle}</h2>
          <p className="svc-text">{t.educationText}</p>
          <div className="recruit-cta-actions cred-actions">
            {FEATURES.careerTools && <Link to="/recruit/qualifications" className="hero-v2-btn hero-v2-btn-primary">{t.toQualifications}</Link>}
            <Link to="/company" className="contact-mail-btn">{t.toCompany}</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
