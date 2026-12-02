/**
 * media.js - トップページのメインビジュアルに流す動画の設定（日本語・英語で共通）
 *
 * 動画を使うときは、ファイルを public/videos/ に置き、下の video にパスを書く。
 *   例: public/videos/hero.mp4 → video: "/videos/hero.mp4"
 * poster は動画の読み込みが終わるまで出す画像（任意。例: "/images/hero-poster.jpg"）。
 *
 * 通信量と表示速度のため、次の場合は動画を流さず、いつもの背景（グラデーション）にする。
 *   - 画面の幅が狭い（スマートフォン）
 *   - 端末で「視差効果を減らす」「データセーバー（通信量を節約）」が設定されている
 * 動画は音なし・繰り返し再生。目安は 10〜20 秒・幅 1280px・3MB 以下（H.264 の mp4）。
 * 空のままなら動画は使わない。
 */
export default {
  heroVideo: "",
  heroPoster: "",
  // 動画を流す画面の最小の幅（px）
  heroVideoMinWidth: 769,
};
