#!/bin/bash
# SSL 設定スクリプト（複数ドメイン対応）

set -euo pipefail

EMAIL="shin.wakita0823@gmail.com"
WEBROOT="/var/www/passukuru/passukuru-fe"
NGINX_CONF_DIR="/etc/nginx/conf.d"
TEMPLATE="$NGINX_CONF_DIR/https_template"

if [ $# -lt 1 ]; then
    echo "Usage: $0 <domain1> [domain2 ... domainN]"
    exit 1
fi

# certbot に渡す -d オプションを組み立てる
CERTBOT_DOMAINS=()
for DOMAIN in "$@"; do
    CERTBOT_DOMAINS+=("-d" "$DOMAIN")
done

# 1. dry-run 実行
echo ">>> Dry-run 実行中..."
if ! certbot certonly --dry-run --force-renewal --agree-tos --webroot -w "$WEBROOT" --cert-name "$1" "${CERTBOT_DOMAINS[@]}" -m "$EMAIL" -n; then
    echo "エラー: certbot dry-run に失敗しました。処理を中断します。"
    exit 1
fi

echo ">>> Dry-run 成功。証明書を本番発行します..."

# 2. 本番実行
if ! certbot certonly --agree-tos --force-renewal --webroot -w "$WEBROOT" --cert-name "$1" "${CERTBOT_DOMAINS[@]}" -m "$EMAIL" -n; then
    echo "エラー: certbot 本番発行に失敗しました。"
    exit 1
fi

echo ">>> 証明書取得成功"

# 3. Nginx 設定生成（最初のドメインを代表名に使う）
PRIMARY_DOMAIN=$1
CONF_FILE="$NGINX_CONF_DIR/${PRIMARY_DOMAIN}.conf"

if [ ! -f "$TEMPLATE" ]; then
    echo "エラー: Nginx テンプレート $TEMPLATE が存在しません"
    exit 1
fi

echo ">>> Nginx 設定ファイル生成: $CONF_FILE"
sed "s/__domain__/$PRIMARY_DOMAIN/g" "$TEMPLATE" > "$CONF_FILE"

# 4. nginx 設定テスト
echo ">>> nginx 設定テスト実行..."
if ! nginx -t; then
    echo "エラー: nginx 設定テストに失敗しました。"
    exit 1
fi

# 5. nginx 再起動
echo ">>> nginx 再起動中..."
systemctl reload nginx
echo ">>> 完了: ${CERTBOT_DOMAINS[*]} の SSL 設定が完了しました"

