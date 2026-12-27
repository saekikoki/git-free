/**
 * DiagnosisPage.jsx - 警備プラン診断（/diagnosis/）
 *
 * 4つの質問に答えると、点数のいちばん高い警備サービスを「おすすめ」として表示する。
 * 結果から、サービスの詳細・料金シミュレーター（警備の種類を選んだ状態）・相談メールへ進める。
 * 質問と点数は src/content/{ja,en}/tools.js の diagnosis。
 */
import Link from "../../i18n/LocalizedLink";
import PageHead from "../../components/layout/PageHead";
import PageHero from "../../components/layout/PageHero";
import Breadcrumb from "../../components/layout/Breadcrumb";
import { breadcrumbJsonLd } from "../../components/layout/seo";
import { localizePath, useLang } from "../../i18n/lang";
import { useContent } from "../../content";
import profile from "../../content/company-profile";
import Quiz from "./Quiz";
import MailComposer from "./MailComposer";
import { FEATURES } from "@edition/config";

export default function DiagnosisPage() {
  const lang = useLang();
  const all = useContent();
  const t = all.tools.diagnosis;
  const services = all.services.items;
  const keys = services.map((s) => s.slug);
  const find = (slug) => services.find((s) => s.slug === slug);
  // 文言の {count} を、質問の数に置き換える
  const withCount = (text) => text.replaceAll("{count}", String(t.questions.length));

  const renderResult = ({ ranking, totals, answers, restart }) => {
    const top = find(ranking[0]);
    const second = totals[ranking[1]] > 0 ? find(ranking[1]) : null;
    const body = [
      t.mailIntro,
      "",
      t.mailAnswers,
      ...t.questions.map((q, i) => `${q.q} → ${q.options[answers[i]]?.label || ""}`),
      "",
      t.mailResult,
      `${top.title}${second ? ` / ${second.title}` : ""}`,
      "",
      t.mailContact,
    ].join("\n");

    return (
      <div className="quiz-result">
        <p className="corp-eyebrow">{t.resultEyebrow}</p>
        <h2 className="corp-h2">{t.resultTitle}</h2>
        <article className="quiz-result-card is-top">
          <span className="quiz-result-icon" aria-hidden="true">{top.icon}</span>
          <div>
            <h3 className="quiz-result-title">{top.title}</h3>
            <p className="quiz-result-text">{t.reasons[top.slug] || top.summary}</p>
            <div className="quiz-result-actions">
              <Link to={`/services/${top.slug}`} className="hero-v2-btn hero-v2-btn-primary">{t.toService}</Link>
              {FEATURES.estimate && (
                <Link to={`/estimate?service=${top.slug}`} className="contact-mail-btn">{t.toEstimate}</Link>
              )}
            </div>
          </div>
        </article>

        {second && (
          <>
            <h3 className="quiz-second-heading">{t.secondTitle}</h3>
            <Link to={`/services/${second.slug}`} className="svc-other quiz-second">
              <span className="svc-other-icon" aria-hidden="true">{second.icon}</span>
              <span className="svc-other-title">{second.title}</span>
              <span className="svc-other-text">{t.reasons[second.slug] || second.summary}</span>
            </Link>
          </>
        )}

        <h3 className="quiz-second-heading">{t.mailTitle}</h3>
        <MailComposer to={profile.email} subject={t.mailSubject} body={body} />

        <button type="button" className="quiz-back" onClick={restart}>{t.restart}</button>
      </div>
    );
  };

  return (
    <div className="corp tools-page">
      <PageHead
        title={t.title}
        description={withCount(t.description)}
        jsonLd={breadcrumbJsonLd([
          { name: all.common.breadcrumbTop, path: localizePath("/", lang) },
          { name: t.title, path: localizePath("/diagnosis", lang) },
        ])}
      />
      <PageHero eyebrow={t.eyebrow} title={t.title} lead={withCount(t.lead)} />
      <Breadcrumb items={[{ name: t.title }]} />

      <section className="corp-section">
        <div className="corp-container svc-narrow">
          <Quiz questions={t.questions} keys={keys} t={t} renderResult={renderResult} />
        </div>
      </section>
    </div>
  );
}
