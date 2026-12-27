/**
 * MobileCtaBar.jsx - スマートフォンの画面下に固定で表示するボタン（廉価版）
 *
 *   📞 電話する（緊急時24時間） / 🧮 料金の目安 / ✉ メール
 * 画面の幅が狭いときだけ表示する（CSS: src/styles/site-ui.css）。パソコンでは表示しない。
 * 電話番号は src/content/company-profile.js、文言は src/content/{ja,en}/common.js の mobileCta。
 */
import Link from "../../i18n/LocalizedLink";
import { useContent } from "../../content";
import profile from "../../content/company-profile";
import { FEATURES } from "./config";

export default function MobileCtaBar() {
  const t = useContent().common.mobileCta;
  const tel = `tel:${profile.phoneIntl.replace(/[^\d+]/g, "")}`;

  return (
    <nav className="mobile-cta" aria-label={t.label}>
      <a href={tel} className="mobile-cta-btn mobile-cta-btn--call">
        <span aria-hidden="true">📞</span>
        <span className="mobile-cta-label">{t.call}<small>{t.callNote}</small></span>
      </a>
      {FEATURES.estimate && (
        <Link to="/estimate" className="mobile-cta-btn">
          <span aria-hidden="true">🧮</span>
          <span className="mobile-cta-label">{t.estimate}</span>
        </Link>
      )}
      <Link to="/contact" className="mobile-cta-btn">
        <span aria-hidden="true">✉️</span>
        <span className="mobile-cta-label">{t.contact}</span>
      </Link>
    </nav>
  );
}
