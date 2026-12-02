/**
 * AreasPage.jsx - 対応エリアの一覧（/areas/。廉価版のみ）
 *
 * 色分けした日本地図（JapanTileMap）と、地域ごとのページへのカードを表示する。
 * 文言と対応エリアは src/content/{ja,en}/areas.js。
 */
import Link from "../../i18n/LocalizedLink";
import PageHead from "../../components/layout/PageHead";
import PageHero from "../../components/layout/PageHero";
import Breadcrumb from "../../components/layout/Breadcrumb";
import { breadcrumbJsonLd } from "../../components/layout/seo";
import { localizePath, useLang } from "../../i18n/lang";
import { useContent } from "../../content";
import JapanTileMap from "./JapanTileMap";

export function MapLegend({ t }) {
  return (
    <ul className="jp-legend">
      <li><span className="jp-legend-mark jp-tile--page" aria-hidden="true" />{t.legend.page}</li>
      <li><span className="jp-legend-mark jp-tile--partial" aria-hidden="true" />{t.legend.partial}</li>
      <li><span className="jp-legend-mark jp-tile--none" aria-hidden="true" />{t.legend.none}</li>
    </ul>
  );
}

export default function AreasPage() {
  const lang = useLang();
  const all = useContent();
  const t = all.areas;

  return (
    <div className="corp areas-page">
      <PageHead
        title={t.title}
        description={t.description}
        jsonLd={breadcrumbJsonLd([
          { name: all.common.breadcrumbTop, path: localizePath("/", lang) },
          { name: t.title, path: localizePath("/areas", lang) },
        ])}
      />
      <PageHero eyebrow={t.eyebrow} title={t.title} lead={t.lead} />
      <Breadcrumb items={[{ name: t.title }]} />

      <section className="corp-section">
        <div className="corp-container areas-layout">
          <div className="areas-map">
            <JapanTileMap areas={t.items} partial={t.partial} title={t.mapTitle} />
            <MapLegend t={t} />
            <p className="tool-hint">{t.mapHint}</p>
          </div>

          <div className="areas-list">
            <h2 className="tool-h2">{t.listTitle}</h2>
            {t.items.map((a) => (
              <article key={a.slug} className="area-card">
                <h3 className="area-card-title"><Link to={`/areas/${a.slug}`}>{a.title}</Link></h3>
                <p className="area-card-office">
                  {lang === "en" ? `${a.office.name} (${a.office.address})` : `${a.office.name}（${a.office.address}）`}
                </p>
                <p className="area-card-text">{a.summary}</p>
                <span className="case-card-more" aria-hidden="true">{t.more} →</span>
              </article>
            ))}
            <div className="area-partial">
              <h2 className="area-partial-title">{t.partialTitle}</h2>
              <p>{t.partialText}</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
