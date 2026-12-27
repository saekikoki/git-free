/**
 * トップページの文言（日本語）
 *
 * title: 検索結果やブラウザのタブに出るトップページのタイトル。
 *        「サイト名｜何をしている会社か」の形にすると、検索で見つけてもらいやすい
 * hero: 一番上のメインビジュアル
 * services / achievements: 見出しだけ。カードの中身は services.js・cases.js から表示する
 * columns: 最新コラムの見出し（廉価版のみ）
 * 内容は架空のサンプルです。
 */
import P from "../company-profile";

export default {
  title: `${P.siteName}｜施設警備・巡回警備・交通誘導警備・雑踏警備`,
  description: `${P.siteName}は、施設警備・巡回警備・保安警備・交通誘導警備・雑踏警備・駐車場警備を提供する警備会社です。教育を受けた警備員が、施設・道路・イベントの安全と安心を24時間365日支えます。`,

  hero: {
    eyebrow: "SECURITY SERVICES",
    titleLine1: "人と街の安全を、",
    titleAccent: "24時間守る警備",
    lead: "施設・道路・イベント・駐車場まで。\n教育を受けた警備員が、現場の安全と安心を支えます。",
    primaryButton: "警備サービスを見る",
    secondaryButton: "お問い合わせ",
  },

  services: {
    eyebrow: "SECURITY SERVICES",
    title: "事業内容",
    sub: "現場の安全を支える6つの警備サービス",
  },

  achievements: {
    title: "実績紹介",
    sub: "さまざまな現場で、安全と安心を支えています",
    carouselLabel: "導入事例スライダー",
    carouselRole: "カルーセル",
    prev: "前の事例",
    next: "次の事例",
    dot: "事例",
    stats: [
      { id: "sites", value: "480", unit: "か所+", label: "契約施設・現場数" },
      { id: "guards", value: "420", unit: "名", label: "警備員数" },
      { id: "satisfaction", value: "98", unit: "%", label: "顧客満足度" },
      { id: "years", value: "30", unit: "年", label: "事業継続年数" },
    ],
  },

  columns: {
    heading: "コラム",
    more: "コラム一覧を見る",
  },

  // 管制センターの様子（動きのあるイメージ表示。数値は実際の運用状況ではない）
  //   logs の {site} には sites の名前が入る
  control: {
    eyebrow: "CONTROL CENTER",
    title: "管制センターが、24時間見守っています",
    lead: "各現場の警備員とつながる管制センターが、昼も夜も状況を確認し、異常があればすぐに指示を出します。",
    clock: "現在の時刻（日本時間）",
    status: "通常運用中",
    stats: [
      { id: "sites", label: "稼働中の現場", unit: "か所" },
      { id: "guards", label: "勤務中の警備員", unit: "名" },
      { id: "reports", label: "本日の報告", unit: "件" },
      { id: "response", label: "平均の応答時間", unit: "秒" },
    ],
    logTitle: "最新の報告",
    logs: ["{site} 巡回完了。異常なし", "{site} 定時連絡を受信", "{site} 施錠の確認を完了", "{site} 交代の引き継ぎを完了", "{site} 出入管理の記録を受信"],
    sites: ["商業施設A", "オフィスビルB", "物流倉庫C", "工事現場D", "駐車場E", "病院F", "工場G", "イベント会場H"],
    note: "※ 表示はイメージです。数値・報告は実際の運用状況ではありません。",
    more: "管制センターの開設について",
    // リンク先の記事を news-archive に移したため、リンクを外している（"" だとリンクは表示されない）。
    // 戻すときは、記事を news/ に戻してから下の行を有効にする。
    // moreLink: "/news/2025-07-01-control-center",
    moreLink: "",
  },

  // お役立ちツールへの入口（廉価版のみ）
  tools: {
    eyebrow: "TOOLS",
    title: "お役立ちツール",
    sub: "ご依頼の前に、料金の目安や、現場に合う警備を確かめられます",
    // feature … src/editions/lite/config.js の FEATURES のこの機能がオフなら、そのカードは出ない
    items: [
      { to: "/estimate", feature: "estimate", icon: "🧮", title: "警備料金シミュレーター", text: "人数・時間帯・日数から、料金の目安を計算します" },
      { to: "/diagnosis", feature: "diagnosis", icon: "🧭", title: "警備プラン診断", text: "4つの質問で、現場に合った警備が分かります" },
      { to: "/areas", feature: "areas", icon: "🗾", title: "対応エリア", text: "地図から、対応している地域を確かめられます" },
      { to: "/downloads", feature: "downloads", icon: "📄", title: "資料ダウンロード", text: "会社案内を印刷・PDF で保存できます" },
    ],
  },
};
