#!/usr/bin/env bash
# Installs the live server of Margin of Error (Hata Payı) on a Linux server that already runs Nginx.
#
#   sudo bash deploy/install.sh [address] [port]
#   sudo bash deploy/install.sh hatapayi.utkukose.com 8095
#
# It adds one systemd service, one Nginx site and one certificate, and leaves the other applications of the
# server as they are. If the port is taken, the next free port is used. The script can be run again: it
# repeats only what is missing, for example the certificate when the DNS record was not ready before.
set -euo pipefail

DOMAIN="${1:-hatapayi.utkukose.com}"
PORT="${2:-8095}"
NAME=margin-of-error
DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
UNIT="/etc/systemd/system/$NAME.service"
SITE="/etc/nginx/sites-available/$DOMAIN"
LINK="/etc/nginx/sites-enabled/$DOMAIN"

say()  { printf '\n== %s\n' "$*"; }
stop() { printf '\nSTOPPED: %s\n' "$*" >&2; exit 1; }
busy() { [ -n "$(ss -ltnH "sport = :$1")" ]; }
health() { [[ "$(curl -s --max-time 5 "$1/api/health" 2>/dev/null)" == *'"app":"margin-of-error"'* ]]; }
# The scheduled renewal of the server waits for a random time of up to eight minutes and allows no second Certbot
# meanwhile. The certificate gets its own name, so that Certbot never offers to replace another certificate.
certificate() {
  if pgrep -x certbot >/dev/null; then echo "Certbot is renewing other certificates. This can take up to fifteen minutes."; fi
  for _ in $(seq 1 90); do pgrep -x certbot >/dev/null || break; sleep 10; done
  certbot --nginx -d "$DOMAIN" --cert-name "$DOMAIN" --redirect "$@" && return
  ps -o pid,etime,cmd -C certbot || true
  stop "Certbot did not finish. Everything else is ready. Run the script again after a few minutes."
}

[ "$(id -u)" = 0 ] || stop "Run the script as root: sudo bash deploy/install.sh"
[[ "$DOMAIN" =~ ^[A-Za-z0-9.-]+\.[A-Za-z]{2,}$ ]] || stop "'$DOMAIN' is not an address such as hatapayi.utkukose.com"
[[ "$PORT" =~ ^[0-9]+$ ]] || stop "'$PORT' is not a port number"
case "$DIR" in /root/*|/home/*) stop "Move the folder to /opt first: mv '$DIR' /opt/" ;; esac
command -v nginx >/dev/null || stop "Nginx was not found. deploy/DEPLOY.md describes the other ways."

say "1/4  Python environment"
if [ ! -x "$DIR/.venv/bin/python" ]; then
  python3 -m venv "$DIR/.venv" || { rm -rf "$DIR/.venv"; apt-get install -y python3-venv; python3 -m venv "$DIR/.venv"; }
fi
"$DIR/.venv/bin/python" -m pip install -q --disable-pip-version-check -r "$DIR/server/requirements.txt"
(cd "$DIR" && PYTHONDONTWRITEBYTECODE=1 .venv/bin/python -c "import server.app") || stop "The server program could not be loaded."

say "2/4  Service"
systemctl stop "$NAME" 2>/dev/null || true
while busy "$PORT"; do echo "Port $PORT is in use, trying $((PORT + 1))."; PORT=$((PORT + 1)); done
sed -E "s#/opt/margin-of-error-workshop#$DIR#g; s#--port [0-9]+#--port $PORT#" "$DIR/deploy/$NAME.service" > "$UNIT"
systemctl daemon-reload
systemctl enable -q "$NAME"
systemctl restart "$NAME"
for _ in $(seq 1 30); do health "http://127.0.0.1:$PORT" && break; sleep 1; done
health "http://127.0.0.1:$PORT" || { journalctl -u "$NAME" -n 20 --no-pager || true; stop "The service did not start. The lines above show the reason."; }
echo "The service answers on port $PORT."

say "3/4  Nginx"
if [ -f "$SITE" ]; then
  sed -i -E "s#(proxy_pass http://127\.0\.0\.1:)[0-9]+;#\1$PORT;#" "$SITE"
else
  sed -E "s#hatapayi\.utkukose\.com#$DOMAIN#g; s#(proxy_pass http://127\.0\.0\.1:)[0-9]+;#\1$PORT;#" "$DIR/deploy/nginx.conf" > "$SITE"
fi
ln -sf "$SITE" "$LINK"
if ! nginx -t; then rm -f "$LINK"; stop "Nginx did not accept the configuration. The new site was taken out again, the other sites are not affected."; fi
systemctl reload nginx

say "4/4  Certificate"
if [ ! -d "/etc/letsencrypt/live/$DOMAIN" ]; then
  ip="$(getent ahostsv4 "$DOMAIN" | awk 'NR == 1 { print $1 }' || true)"
  [ -n "$ip" ] || ip="$(curl -s --max-time 10 -H 'accept: application/dns-json' "https://cloudflare-dns.com/dns-query?name=$DOMAIN&type=A" | grep -oE '"data":"[0-9.]+"' | head -n 1 | grep -oE '[0-9.]+' || true)"
  [ -n "$ip" ] || stop "There is no A record for $DOMAIN yet. Everything else is ready. Add the record, wait a few minutes and run the script again."
  echo "$DOMAIN points to $ip. The addresses of this server: $(hostname -I)"
  [[ "$(certbot plugins 2>/dev/null)" == *"* nginx"* ]] || apt-get install -y certbot python3-certbot-nginx
  certificate
elif ! grep -q "live/$DOMAIN/" "$SITE"; then
  certificate --reinstall
fi

for _ in $(seq 1 10); do health "https://$DOMAIN" && break; sleep 2; done
if health "https://$DOMAIN"; then
  say "READY: https://$DOMAIN/present.html"
else
  stop "https://$DOMAIN/api/health does not answer from this server. Try the address in a browser."
fi
