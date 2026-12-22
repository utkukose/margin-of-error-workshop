# Deploying the live server

The live server is one FastAPI process. It delivers the web application and connects the phones to the projector. It keeps a session in memory only and forgets a room ten hours after it was created. The steps below use a Linux server with a public IP address and the address `hatapayi.utkukose.com`. It can run next to other applications, because it has its own address, its own port and its own service.

## 1. DNS

Create an A record where the DNS of the domain is managed: type `A`, name `hatapayi`, value the public IP address of the server, and a short TTL such as 300 seconds. `nslookup hatapayi.utkukose.com` shows the address when the record is ready.

## 2. Installation with Nginx

```bash
sudo git clone https://github.com/utkukose/margin-of-error-workshop.git /opt/margin-of-error-workshop
sudo bash /opt/margin-of-error-workshop/deploy/install.sh
```

The script needs Nginx and Python 3.8 or later. It creates the Python environment, starts the service `margin-of-error`, adds the Nginx site and obtains the certificate. The last line gives the address of the projector page.

- **Another address or port:** `sudo bash deploy/install.sh statistics.example.org 8100`. Port 8095 is the default. If the port is taken, the next free port is used.
- **Another run:** The script can be run again at any time outside a session. It repeats only what is missing, for example the certificate when the DNS record was not ready before.
- **Other certificates on the server:** The scheduled renewal of Certbot can keep the script waiting for some minutes. If Certbot ever offers to expand or replace the certificate of another site, choose "Cancel".

## 3. Other ways

- **Without the script:** Create a virtual environment in `.venv`, install `server/requirements.txt`, copy `deploy/margin-of-error.service` to `/etc/systemd/system/` and `deploy/nginx.conf` to the Nginx sites, and run `sudo certbot --nginx -d hatapayi.utkukose.com --cert-name hatapayi.utkukose.com --redirect`.
- **Docker:** `sudo docker compose up -d --build` starts the server on `127.0.0.1:8095`. The proxy is set up as above.
- **Caddy:** Add the block in `deploy/Caddyfile` to the existing Caddyfile and run `sudo systemctl reload caddy`.
- **Plesk:** Add the subdomain and issue a Let's Encrypt certificate for it. In "Apache & nginx Settings", turn off "Proxy mode" and paste the `location / { ... }` block of `deploy/nginx.conf` into "Additional nginx directives".

Whatever the choice, the proxy must pass WebSocket upgrades (`Upgrade` and `Connection` headers).

## 4. Check

1. `curl -s https://hatapayi.utkukose.com/api/health` returns `{"ok":true,"app":"margin-of-error",...}`.
2. Open `https://hatapayi.utkukose.com/present.html` and press "Start a live session". The top bar shows a green dot and a room code.
3. Read the QR code with a phone and join. The number of participants on the projector increases.

For a rehearsal with simulated phones, run `node tools/rehearsal.mjs https://hatapayi.utkukose.com <room code> 40`. Simulated answers must never be presented to an audience as real data. The real session starts with a fresh room.

## 5. Update

Rooms live in memory, so the server is updated or restarted only when no session is running.

```bash
cd /opt/margin-of-error-workshop && sudo git pull && sudo systemctl restart margin-of-error
```

## Settings

The server reads these environment variables. With the service they are set in `/etc/systemd/system/margin-of-error.service`.

| Variable | Meaning | Default |
|---|---|---|
| `HP_ORIGINS` | Other addresses whose pages may use this server, separated by commas. Pages delivered by the server itself are always accepted | `https://utkukose.github.io` |
| `HP_MAX_PARTICIPANTS` | Largest number of participants in a room | `400` |
| `HP_ROOM_TTL` | Lifetime of a room in seconds | `36000` |

Pages opened from GitHub Pages use the server named in `docs/config.js`.
