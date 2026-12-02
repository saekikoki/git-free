/**
 * MailComposer.jsx - 入力内容から作った「メールの下書き」を表示し、メールソフトで開くための部品
 *
 *   <MailComposer to="info@example.com" subject="件名" body="本文" />
 *
 * - 「メールソフトで開く」… mailto: リンク（パソコン・スマホの既定のメールアプリが開く）
 * - 「本文をコピー」      … Web メール（Gmail など）を使う人向けに、本文をクリップボードへ
 * 文言は src/content/{ja,en}/common.js の mail。
 */
import { useState } from "react";
import { useContent } from "../../content";
import { mailtoUrl } from "./mail";

export default function MailComposer({ to, subject, body, disabled = false }) {
  const t = useContent().common.mail;
  const [copied, setCopied] = useState("");

  const copy = async (text, key) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(key);
      setTimeout(() => setCopied(""), 2000);
    } catch {
      // コピーできない環境では何もしない（本文は画面に表示されている）
    }
  };

  return (
    <div className="mail-composer">
      <dl className="mail-composer-head">
        <div><dt>{t.to}</dt><dd>{to}</dd></div>
        <div><dt>{t.subject}</dt><dd>{subject}</dd></div>
      </dl>
      <label className="mail-composer-label" htmlFor="mail-composer-body">{t.body}</label>
      <textarea id="mail-composer-body" className="mail-composer-body" value={body} readOnly rows={10} />
      <div className="mail-composer-actions">
        {disabled ? (
          <span className="hero-v2-btn hero-v2-btn-primary is-disabled" aria-disabled="true">{t.open}</span>
        ) : (
          <a className="hero-v2-btn hero-v2-btn-primary" href={mailtoUrl(to, subject, body)}>{t.open}</a>
        )}
        <button type="button" className="contact-mail-btn" onClick={() => copy(body, "body")}>
          {copied === "body" ? t.copied : t.copyBody}
        </button>
        <button type="button" className="contact-mail-btn" onClick={() => copy(to, "to")}>
          {copied === "to" ? t.copied : t.copyTo}
        </button>
      </div>
      <p className="mail-composer-note">{t.note}</p>
    </div>
  );
}
