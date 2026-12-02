/**
 * JapanTileMap.jsx - 対応エリアを色分けした日本地図（タイル型）
 *
 *   濃い色 … 対応エリア（押すとその地域のページへ）
 *   薄い色 … ご相談に応じて対応
 *   灰色   … 対象外
 * マスの配置は ./japanTiles.js。どの都道府県が対応エリアかは src/content/{ja,en}/areas.js。
 * 地図は見た目の補助なので、同じ内容を地図の下にリンクの一覧でも出している（読み上げソフトの利用者向け）。
 */
import { useNavigate } from "react-router-dom";
import { localizePath, useLang } from "../../i18n/lang";
import { JAPAN_TILES, TILE_COLS, TILE_ROWS } from "./japanTiles";

const SIZE = 44;  // 1マスの大きさ
const GAP = 4;    // マスの間のすき間

export default function JapanTileMap({ areas, partial = [], title, current }) {
  const lang = useLang();
  const navigate = useNavigate();
  const byPref = new Map(areas.map((a) => [a.pref, a]));

  return (
    <svg
      className="jp-map"
      viewBox={`0 0 ${TILE_COLS * SIZE} ${TILE_ROWS * SIZE}`}
      role="group"
      aria-label={title}
    >
      {JAPAN_TILES.map(([code, ja, en, col, row]) => {
        const area = byPref.get(code);
        const status = area ? "page" : partial.includes(code) ? "partial" : "none";
        const x = col * SIZE + GAP / 2;
        const y = row * SIZE + GAP / 2;
        const w = SIZE - GAP;
        const label = lang === "en" ? en.slice(0, 3) : ja;
        const tile = (
          <>
            <rect x={x} y={y} width={w} height={w} rx="6" />
            <text x={x + w / 2} y={y + w / 2} dominantBaseline="central" textAnchor="middle" className={ja.length > 2 && lang !== "en" ? "is-long" : ""}>
              {label}
            </text>
          </>
        );
        const cls = `jp-tile jp-tile--${status} ${current === code ? "is-current" : ""}`;

        if (!area) {
          return <g key={code} className={cls} aria-hidden="true">{tile}</g>;
        }
        const href = localizePath(`/areas/${area.slug}`, lang);
        return (
          <a
            key={code}
            href={href}
            className={cls}
            aria-label={area.title}
            aria-current={current === code ? "page" : undefined}
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return; // 新しいタブで開く操作はそのまま
              e.preventDefault();
              navigate(href);
            }}
          >
            {tile}
          </a>
        );
      })}
    </svg>
  );
}
