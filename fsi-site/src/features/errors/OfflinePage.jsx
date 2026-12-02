/**
 * OfflinePage.jsx - インターネットに接続されていないときのページ（/offline/。廉価版のみ）
 *
 * サイトをアプリのように使える仕組み（PWA・サービスワーカー。dist-lite/sw.js）が、
 * 通信できず、まだ一度も開いていないページを開こうとしたときに、このページを代わりに表示する。
 * 検索エンジンには登録しない（noindex。sitemap.xml にも載せない）。
 */
import Link from "../../i18n/LocalizedLink";
import PageHead from "../../components/layout/PageHead";
import Lines from "../../components/ui/Lines";
import { useContent } from "../../content";

export default function OfflinePage() {
  const t = useContent().common.offline;
  return (
    <section className="notfound">
      <PageHead title={t.title} noindex />
      <p className="notfound-code" aria-hidden="true">⚡</p>
      <h1 className="notfound-title">{t.title}</h1>
      <p className="notfound-text"><Lines text={t.text} /></p>
      <div className="notfound-actions">
        <button type="button" onClick={() => window.location.reload()}>{t.retry}</button>
        <Link to="/">{t.toTop}</Link>
      </div>
    </section>
  );
}
