/**
 * LicenseImage.jsx - 警備業の認定証の画像（会社概要・認定ページで共通）
 *
 * 画像の場所・大きさ・説明文は src/content/company-profile.js の securityLicenseImage。
 * src が空のときは何も表示しない（画像を用意するまでは空のままでよい）。
 * 画像を押すと、元の大きさの画像を新しいタブで開く（細かい文字を読めるように）。
 */
import profile from "../../content/company-profile";
import { useLang } from "../../i18n/lang";

export default function LicenseImage({ className = "" }) {
  const lang = useLang();
  const img = profile.securityLicenseImage;
  if (!img?.src) return null;
  const alt = img.alt?.[lang] || img.alt?.ja || "";

  return (
    <a href={img.src} target="_blank" rel="noopener noreferrer" className={`license-image ${className}`}>
      <img src={img.src} alt={alt} width={img.width} height={img.height} loading="lazy" decoding="async" />
    </a>
  );
}
