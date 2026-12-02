#!/bin/bash
# ============================================================
# 廉価版の dist-lite/ を S3 にアップロードする関数（deploy-lite.sh・cloudformation/deploy.sh から読み込む）
# ============================================================
# 使い方（プロジェクト直下で）:
#   source infra/scripts/lib/upload-lite.sh
#   upload_lite <バケット名> <リージョン> <圧縮するか: true|false>
#
# 圧縮する（true）… S3 だけで公開するとき。S3 はファイルを圧縮して送らないので、
#                   HTML・CSS・JS などを前もって gzip で圧縮し（scripts/lite/precompress.mjs）、
#                   「圧縮済み」の印（Content-Encoding: gzip）を付けてアップロードする。転送量が 1/3〜1/5 になる。
# 圧縮しない（false）… CloudFront で公開するとき。CloudFront が自動で圧縮するので、そのままアップロードする。
#
# キャッシュの設定:
#   assets/ の JS・CSS … ファイル名が中身ごとに変わるので、長くキャッシュさせる（1年）
#   それ以外（HTML・sitemap.xml・sw.js など）… 更新がすぐ届くようにキャッシュしない
# 新しい HTML が参照するファイルが先にそろうよう、assets/ から先にアップロードし、古いファイルの削除は最後に行う。
# ============================================================

# 圧縮するファイルの種類（scripts/lite/precompress.mjs の GZIP_EXTENSIONS と同じにする）
LITE_GZIP_TYPES=("*.html" "*.css" "*.js" "*.svg" "*.xml" "*.json" "*.txt" "*.webmanifest")

lite_includes() { local p; for p in "${LITE_GZIP_TYPES[@]}"; do printf -- '--include\n%s\n' "$p"; done; }
lite_excludes() { local p; for p in "${LITE_GZIP_TYPES[@]}"; do printf -- '--exclude\n%s\n' "$p"; done; }

upload_lite() {
  local bucket="$1" region="$2" gzip="$3"
  local immutable="public, max-age=31536000, immutable"
  local s3="s3://${bucket}"

  if [ "$gzip" != "true" ]; then
    aws s3 sync dist-lite/assets "${s3}/assets" --region "$region" --cache-control "$immutable"
    aws s3 sync dist-lite "$s3" --region "$region" --delete --exclude "assets/*" --cache-control "no-cache"
    aws s3 cp dist-lite/manifest.webmanifest "${s3}/manifest.webmanifest" --region "$region" \
      --content-type "application/manifest+json" --cache-control "no-cache"
    aws s3 sync dist-lite/assets "${s3}/assets" --region "$region" --delete --cache-control "$immutable"
    return
  fi

  node scripts/lite/precompress.mjs
  local src="dist-lite-gz"
  local inc exc
  mapfile -t inc < <(lite_includes)
  mapfile -t exc < <(lite_excludes)

  # 1. assets/（圧縮したもの・圧縮しないもの）
  aws s3 sync "${src}/assets" "${s3}/assets" --region "$region" \
    --exclude "*" "${inc[@]}" --content-encoding gzip --cache-control "$immutable"
  aws s3 sync "${src}/assets" "${s3}/assets" --region "$region" \
    "${exc[@]}" --cache-control "$immutable"

  # 2. HTML など（圧縮したもの）。404.html は圧縮していないので次で送る
  aws s3 sync "$src" "$s3" --region "$region" --delete \
    --exclude "*" "${inc[@]}" --exclude "assets/*" --exclude "404.html" \
    --content-encoding gzip --cache-control "no-cache"
  # 3. 画像・404.html など（圧縮しないもの）
  aws s3 sync "$src" "$s3" --region "$region" --delete \
    "${exc[@]}" --include "404.html" --exclude "assets/*" --cache-control "no-cache"
  # 4. manifest.webmanifest は種類（Content-Type）を正しく付け直す（自動では判定されないため）
  aws s3 cp "${src}/manifest.webmanifest" "${s3}/manifest.webmanifest" --region "$region" \
    --content-type "application/manifest+json" --content-encoding gzip --cache-control "no-cache"

  # 5. 使われなくなった古い JS・CSS を最後に掃除する
  aws s3 sync "${src}/assets" "${s3}/assets" --region "$region" --delete \
    --exclude "*" "${inc[@]}" --content-encoding gzip --cache-control "$immutable"
  aws s3 sync "${src}/assets" "${s3}/assets" --region "$region" --delete \
    "${exc[@]}" --cache-control "$immutable"

  rm -rf "$src"
}
