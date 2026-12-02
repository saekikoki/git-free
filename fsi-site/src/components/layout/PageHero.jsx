/**
 * PageHero.jsx - 下層ページの上部の見出し（濃い紺の帯）
 *
 *   <PageHero eyebrow="ESTIMATE" title="警備料金シミュレーター" lead="説明（\n で改行）" />
 * ページの見出し（h1）はここに1つだけ置く。
 */
import Lines from "../ui/Lines";

export default function PageHero({ eyebrow, title, lead, children }) {
  return (
    <section className="newsx-hero">
      <div className="corp-container">
        {eyebrow && <p className="corp-hero-eyebrow">{eyebrow}</p>}
        <h1 className="newsx-hero-title">{title}</h1>
        {lead && <p className="newsx-hero-lead"><Lines text={lead} /></p>}
        {children}
      </div>
    </section>
  );
}
