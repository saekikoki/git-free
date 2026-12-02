/**
 * ControlCenter.jsx - トップページの「管制センター」のイメージ表示（廉価版のみ）
 *
 * 24時間の監視体制を、動きのある画面で伝えるための演出。
 *   - 日本時間の時計（1秒ごとに更新）
 *   - 稼働中の現場・勤務中の警備員などの数（時刻に合わせて変わる見本の数値）
 *   - 最新の報告（見本の文章を順に表示）
 *   - レーダーのアニメーション（「視差効果を減らす」設定の端末では止める。motion.css）
 * ★ 数値と報告は実際の運用状況ではない（画面にも注記を出している）。
 * 文言は src/content/{ja,en}/home.js の control。
 *
 * 事前HTML化のときは時刻が分からないので「--:--」を出し、ブラウザで表示したあとに動き出す。
 */
import { useEffect, useState } from "react";
import Link from "../../i18n/LocalizedLink";
import { useContent } from "../../content";

/** 0〜1 の決まった乱数（同じ seed なら同じ値。ブラウザごとに数値がばらばらにならないように） */
function rand(seed) {
  const x = Math.sin(seed * 12.9898) * 43758.5453;
  return x - Math.floor(x);
}

/** 日本時間の時・分・秒 */
function jstParts(date) {
  const jst = new Date(date.getTime() + 9 * 3600 * 1000);
  return { h: jst.getUTCHours(), m: jst.getUTCMinutes(), s: jst.getUTCSeconds() };
}

const pad = (n) => String(n).padStart(2, "0");

/** 時刻から見本の数値を作る（昼は現場が多く、夜は少し減る。10秒ごとに少し揺れる） */
function snapshot(date) {
  const { h, m } = jstParts(date);
  const minutes = h * 60 + m;
  const seed = Math.floor(date.getTime() / 10000);
  const day = Math.sin(((minutes - 360) / 1440) * Math.PI * 2); // 12時ごろ最大、0時ごろ最小
  const sites = Math.round(150 + 25 * day + rand(seed) * 4);
  return {
    sites,
    guards: Math.round(sites * 1.35 + rand(seed + 1) * 6),
    reports: Math.floor(minutes * 0.85 + rand(Math.floor(minutes / 5)) * 5),
    response: Math.round(16 + rand(seed + 2) * 9),
  };
}

/** 最新の報告（新しい順に4件） */
function recentLogs(date, t) {
  const step = 150 * 1000; // 2分半ごとに1件
  const base = Math.floor(date.getTime() / step);
  return [0, 1, 2, 3].map((k) => {
    const n = base - k;
    const at = jstParts(new Date(n * step));
    const text = t.logs[Math.floor(rand(n) * t.logs.length)].replace("{site}", t.sites[Math.floor(rand(n + 7) * t.sites.length)]);
    return { key: n, time: `${pad(at.h)}:${pad(at.m)}`, text };
  });
}

export default function ControlCenter() {
  const t = useContent().home.control;
  const [now, setNow] = useState(null);

  useEffect(() => {
    const tick = () => setNow(new Date());
    const first = setTimeout(tick, 0);
    const timer = setInterval(tick, 1000);
    return () => {
      clearTimeout(first);
      clearInterval(timer);
    };
  }, []);

  const clock = now ? (({ h, m, s }) => `${pad(h)}:${pad(m)}:${pad(s)}`)(jstParts(now)) : "--:--:--";
  const values = now ? snapshot(now) : null;
  const logs = now ? recentLogs(now, t) : [];

  return (
    <section className="cc" aria-labelledby="cc-title">
      <div className="cc-inner">
        <div className="cc-head">
          <p className="cc-eyebrow">{t.eyebrow}</p>
          <h2 id="cc-title" className="cc-title">{t.title}</h2>
          <p className="cc-lead">{t.lead}</p>
        </div>

        <div className="cc-panel">
          <div className="cc-radar" aria-hidden="true">
            <svg viewBox="0 0 200 200">
              <circle cx="100" cy="100" r="92" className="cc-ring" />
              <circle cx="100" cy="100" r="62" className="cc-ring" />
              <circle cx="100" cy="100" r="32" className="cc-ring" />
              <line x1="100" y1="8" x2="100" y2="192" className="cc-axis" />
              <line x1="8" y1="100" x2="192" y2="100" className="cc-axis" />
              <g className="cc-sweep">
                <path d="M100 100 L100 8 A92 92 0 0 1 165 35 Z" />
              </g>
              <circle cx="132" cy="62" r="4" className="cc-dot" />
              <circle cx="64" cy="128" r="4" className="cc-dot cc-dot-2" />
              <circle cx="146" cy="138" r="4" className="cc-dot cc-dot-3" />
              <circle cx="78" cy="58" r="4" className="cc-dot cc-dot-4" />
            </svg>
          </div>

          <div className="cc-board">
            <div className="cc-status-row">
              <span className="cc-status"><span className="cc-pulse" aria-hidden="true" />{t.status}</span>
              <span className="cc-clock">
                <span className="cc-clock-label">{t.clock}</span>
                <time className="cc-clock-value">{clock}</time>
              </span>
            </div>
            <dl className="cc-stats">
              {t.stats.map((s) => (
                <div key={s.id} className="cc-stat">
                  <dt>{s.label}</dt>
                  <dd>{values ? values[s.id].toLocaleString() : "—"}<span>{s.unit}</span></dd>
                </div>
              ))}
            </dl>
            <div className="cc-log">
              <p className="cc-log-title">{t.logTitle}</p>
              <ul>
                {logs.map((l) => (
                  <li key={l.key}><time>{l.time}</time>{l.text}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <p className="cc-note">{t.note}</p>
        {t.moreLink && (
          <p className="cc-more"><Link to={t.moreLink}>{t.more} →</Link></p>
        )}
      </div>
    </section>
  );
}
