/**
 * CaseCard.jsx - 導入事例1件分のカード（一覧・事業内容の詳細・事例の詳細で共通）
 */
import Link from "../../i18n/LocalizedLink";

// level … 見出しの段（一覧ページのように上に h2 がない場所では 2 にする。見出しの段を飛ばさないため）
export default function CaseCard({ item, more, level = 3 }) {
  const Heading = `h${level}`;
  return (
    <article className="case-card" style={{ "--accent": item.color }}>
      <div className="case-card-visual" aria-hidden="true">
        <span className="case-card-icon">{item.icon}</span>
        <span className="case-card-metric">{item.metricValue}</span>
        <span className="case-card-metric-label">{item.metric}</span>
      </div>
      <div className="case-card-body">
        <span className="case-card-industry">{item.industry}</span>
        <Heading className="case-card-title">
          <Link to={`/cases/${item.slug}`}>{item.title}</Link>
        </Heading>
        <p className="case-card-summary">{item.summary}</p>
        <span className="case-card-more" aria-hidden="true">{more} →</span>
      </div>
    </article>
  );
}
