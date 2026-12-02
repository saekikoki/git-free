/**
 * @file Hero.jsx
 * @description トップページのメインビジュアル（ヒーロー）。
 * グラデーション + アニメーションで先進的な第一印象を与え、
 * CTAボタンで主要導線（事業内容・お問い合わせ）へ誘導する。
 * 文言は src/content/{ja,en}/home.js の hero。
 */
import { HashLink } from "react-router-hash-link";
import Link from "../../i18n/LocalizedLink";
import { localizePath, useLang } from "../../i18n/lang";
import { useContent } from "../../content";
import Lines from "../../components/ui/Lines";
import useHydrated from "../../components/ui/useHydrated";
import media from "../../content/media";

/** 背景に動画を流してよい端末か（画面幅・視差効果を減らす・データセーバーを確認） */
function canPlayVideo() {
  if (!media.heroVideo || typeof window === "undefined") return false;
  if (!window.matchMedia?.(`(min-width: ${media.heroVideoMinWidth}px)`).matches) return false;
  if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return false;
  if (navigator.connection?.saveData) return false;
  return true;
}

export default function Hero() {
  const lang = useLang();
  const t = useContent().home.hero;
  // 動画は、ブラウザでの表示が終わってから追加する（事前HTML化の内容と食い違わないように）
  const hydrated = useHydrated();
  const showVideo = hydrated && canPlayVideo();

  return (
    <section className={`hero-v2 ${showVideo ? "has-video" : ""}`}>
      {/* 背景の装飾レイヤー */}
      <div className="hero-v2-bg" aria-hidden="true">
        {showVideo && (
          <video
            className="hero-v2-video"
            src={media.heroVideo}
            poster={media.heroPoster || undefined}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
          />
        )}
        <span className="hero-orb hero-orb-1"></span>
        <span className="hero-orb hero-orb-2"></span>
        <span className="hero-grid"></span>
      </div>

      <div className="hero-v2-inner">
        <p className="hero-v2-eyebrow">{t.eyebrow}</p>
        <h1 className="hero-v2-title">
          {t.titleLine1}<br />
          <span className="hero-v2-accent">{t.titleAccent}</span>
        </h1>
        <p className="hero-v2-lead"><Lines text={t.lead} /></p>
        <div className="hero-v2-actions">
          <HashLink smooth to={localizePath("/#services", lang)} className="hero-v2-btn hero-v2-btn-primary">
            {t.primaryButton}
          </HashLink>
          <Link to="/contact" className="hero-v2-btn hero-v2-btn-ghost">
            {t.secondaryButton}
          </Link>
        </div>
      </div>
    </section>
  );
}
