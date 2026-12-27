/**
 * WorkStylePage.jsx - 向いている職種診断（/recruit/diagnosis/。廉価版のみ）
 *
 * 4つの質問に答えると、点数のいちばん高い職種を表示し、職種の詳細・応募メールの作成・給与シミュレーターへ案内する。
 * 質問と点数は src/content/{ja,en}/careers.js の workstyle、職種は recruit.js の jobs.items。
 */
import Link from "../../i18n/LocalizedLink";
import PageHead from "../../components/layout/PageHead";
import PageHero from "../../components/layout/PageHero";
import Breadcrumb from "../../components/layout/Breadcrumb";
import { breadcrumbJsonLd } from "../../components/layout/seo";
import { localizePath, useLang } from "../../i18n/lang";
import { useContent } from "../../content";
import Quiz from "../tools/Quiz";

export default function WorkStylePage() {
  const lang = useLang();
  const all = useContent();
  const t = all.careers.workstyle;
  const jobs = all.recruit.jobs.items;
  const keys = jobs.map((j) => j.slug);
  const find = (slug) => jobs.find((j) => j.slug === slug);
  // 文言の {count} を、質問の数に置き換える
  const withCount = (text) => text.replaceAll("{count}", String(t.questions.length));

  const renderResult = ({ ranking, totals, restart }) => {
    const top = find(ranking[0]);
    if (!top) return null; // 募集職種が1つもないとき
    const second = totals[ranking[1]] > 0 ? find(ranking[1]) : null;
    return (
      <div className="quiz-result">
        <p className="corp-eyebrow">{t.resultEyebrow}</p>
        <h2 className="corp-h2">{t.resultTitle}</h2>
        <article className="quiz-result-card is-top">
          <span className="quiz-result-icon" aria-hidden="true">🛡️</span>
          <div>
            <span className="recruit-job-cat">{top.category}</span>
            <h3 className="quiz-result-title">{top.title}</h3>
            <p className="quiz-result-text">{t.reasons[top.slug] || top.desc}</p>
            <div className="quiz-result-actions">
              <Link to={`/recruit/jobs/${top.slug}`} className="hero-v2-btn hero-v2-btn-primary">{t.toJob}</Link>
              <Link to={`/recruit/apply?job=${top.slug}`} className="contact-mail-btn">{t.toApply}</Link>
              <Link to="/recruit/salary" className="contact-mail-btn">{t.toSalary}</Link>
            </div>
          </div>
        </article>
        {second && (
          <>
            <h3 className="quiz-second-heading">{t.secondTitle}</h3>
            <Link to={`/recruit/jobs/${second.slug}`} className="svc-other quiz-second">
              <span className="svc-other-title">{second.title}</span>
              <span className="svc-other-text">{t.reasons[second.slug] || second.desc}</span>
            </Link>
          </>
        )}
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
          { name: all.recruit.title, path: localizePath("/recruit", lang) },
          { name: t.title, path: localizePath("/recruit/diagnosis", lang) },
        ])}
      />
      <PageHero eyebrow={t.eyebrow} title={t.title} lead={withCount(t.lead)} />
      <Breadcrumb items={[{ name: all.recruit.title, to: "/recruit" }, { name: t.title }]} />
      <section className="corp-section">
        <div className="corp-container svc-narrow">
          <Quiz questions={t.questions} keys={keys} t={t} renderResult={renderResult} />
        </div>
      </section>
    </div>
  );
}
