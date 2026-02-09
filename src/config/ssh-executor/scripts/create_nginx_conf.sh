#!/bin/bash

# 引数チェック
if [ $# -ne 1 ]; then
    echo "Usage: $0 <domain>"
    exit 1
fi

DOMAIN=$1
TEMPLATE="/etc/nginx/conf.d/http_template"
OUTPUT="/etc/nginx/conf.d/${DOMAIN}.conf"

# テンプレート存在チェック
if [ ! -f "$TEMPLATE" ]; then
    echo "Template file not found: $TEMPLATE"
    exit 2
fi

# テンプレート置換＆出力
sed "s/__domain__/${DOMAIN}/g" "$TEMPLATE" > "$OUTPUT"

# 権限確認（必要に応じて sudo）
nginx -t
if [ $? -ne 0 ]; then
    echo "nginx configuration test failed."
    exit 3
fi

# 設定リロード
nginx -s reload
echo "nginx config for $DOMAIN created and restarted."

# Postfix main.cf に virtual_alias_domains を追加
if ! grep -q "virtual_alias_domains" /etc/postfix/main.cf; then
    # 行が存在しない場合は新規追加
    echo "virtual_alias_domains = $DOMAIN" >> /etc/postfix/main.cf
    echo "Added virtual_alias_domains = $DOMAIN to main.cf"
else
    # 行が存在する場合は、既に含まれているか確認
    if grep -q "virtual_alias_domains.*$DOMAIN" /etc/postfix/main.cf; then
        echo "$DOMAIN already exists in virtual_alias_domains"
    else
        # ドメインを追記
        sed -i "s/^virtual_alias_domains *=.*/&, $DOMAIN/" /etc/postfix/main.cf
        echo "Added $DOMAIN to virtual_alias_domains in main.cf"
    fi
fi

# サービス再起動
systemctl restart postfix
systemctl restart dovecot
echo "Postfix and Dovecot restarted."
