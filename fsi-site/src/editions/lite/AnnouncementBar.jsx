/**
 * AnnouncementBar.jsx - ヘッダーのすぐ下の「期間限定のお知らせ」（廉価版）
 *
 * 内容と期間は ./announcements.js。× ボタンで閉じると、そのお知らせは次から表示しない（ブラウザに覚える）。
 */
import { useSyncExternalStore } from "react";
import Link from "../../i18n/LocalizedLink";
import { useLang } from "../../i18n/lang";
import { useContent } from "../../content";
import { activeAnnouncements } from "./announcements";
import { useToday } from "./today";
import { FEATURES } from "./config";

// 閉じたお知らせの id を、ブラウザ（localStorage）に「,」区切りで覚える
const KEY = "fsi-dismissed-notices";
const listeners = new Set();

function readDismissed() {
  try {
    return localStorage.getItem(KEY) || "";
  } catch {
    return "";
  }
}

function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function dismiss(id) {
  const list = readDismissed().split(",").filter(Boolean);
  if (!list.includes(id)) list.push(id);
  try {
    localStorage.setItem(KEY, list.slice(-20).join(","));
  } catch {
    // 保存できない環境では、このページを開いている間だけ閉じる
  }
  listeners.forEach((l) => l());
}

export default function AnnouncementBar() {
  const lang = useLang();
  const t = useContent().common.banner;
  const today = useToday();
  const dismissed = useSyncExternalStore(subscribe, readDismissed, () => "").split(",");
  const item = activeAnnouncements(today, FEATURES).find((a) => !dismissed.includes(a.id));
  if (!item) return null;

  const text = item[lang] || item.ja;
  const external = text.link && /^https?:\/\//.test(text.link);

  return (
    <div className={`notice-bar notice-bar--${item.level || "info"}`} role="region" aria-label={t.label}>
      <p className="notice-bar-text">
        <span>{text.text}</span>
        {text.link && (external ? (
          <a href={text.link} target="_blank" rel="noopener noreferrer">{text.linkLabel} ↗</a>
        ) : (
          <Link to={text.link}>{text.linkLabel} →</Link>
        ))}
      </p>
      <button type="button" className="notice-bar-close" onClick={() => dismiss(item.id)} aria-label={t.close} title={t.close}>
        ×
      </button>
    </div>
  );
}
