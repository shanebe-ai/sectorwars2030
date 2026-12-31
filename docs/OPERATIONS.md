# Sector Wars 2030: Operations

Launch readiness notes for the production server (37.27.80.77).

## Rate limiting

All `/api` routes are rate limited per client IP. `/health` and Socket.io are not.

| Limiter  | Default                         | Env override                  |
|----------|---------------------------------|-------------------------------|
| Whole API | 300 requests per minute        | `RATE_LIMIT_API_PER_MINUTE`   |
| Login    | 20 failed logins per 15 minutes | `RATE_LIMIT_LOGIN_PER_15MIN`  |
| Register | 10 new accounts per hour        | `RATE_LIMIT_REGISTER_PER_HOUR`|

* Over the limit the API answers `429` with `Retry-After` and a friendly message.
* Successful logins never count toward the login limit.
* `RATE_LIMIT_DISABLED=true` turns it all off (emergency switch).
* Client IP: Express trusts `X-Forwarded-For` only from a proxy on the same
  machine (`TRUST_PROXY` defaults to `loopback`), so it works behind nginx
  and directly on :3000, and clients cannot spoof their IP.
* Counters live in memory and reset when pm2 restarts the server.

## Domain and HTTPS

The game lives at https://sectorwars2030.com (www too) and the admin panel at
https://admin.sectorwars2030.com. DNS: an A record on `@` to 37.27.80.77, a
CNAME `www` to `@`, and a CNAME `admin` to `@`.

nginx does the HTTPS part. It serves the built client (`client/dist`) and
admin (`admin/dist`) straight from disk, and passes `/api`, `/health` and
`/socket.io` to the server on :3000, with websocket upgrades for Socket.io.
The site files live in the repo at `deploy/nginx/`. Certificates are free
ones from Let's Encrypt through certbot, which renews them on its own timer.

The client and admin work out the API address from the page: on the vite
ports (5173, 5174) they use port 3000 on the same host, anywhere else they
use the page's own address. So the old IP links keep working, and nothing
in the build hardcodes a host.

Watch out for leftover env files on the server. `client/.env` and
`admin/.env.local` both had `VITE_API_URL=http://37.27.80.77:3000` from the
old setup. They're gitignored, so deploys never touch them, and Vite still
bakes that value into the build. On https the browser then blocks the http
call and register or login just says "Load failed". Fixed Dec 31 by
commenting the line out and rebuilding. Keep `VITE_API_URL` out of every
`.env*` file in `client/` and `admin/` on the server. Quick check, no output
means clean:

```
grep -rl "37.27.80.77:3000" /home/tradewars/client/dist/assets /home/tradewars/admin/dist/assets
```

One time setup on the server, as root, after the deploy that brings in
`deploy/nginx/`:

```
getent hosts sectorwars2030.com www.sectorwars2030.com admin.sectorwars2030.com
ls /etc/nginx/sites-enabled
cp /home/tradewars/deploy/nginx/sectorwars2030.conf /etc/nginx/sites-available/sectorwars2030.conf
ln -s /etc/nginx/sites-available/sectorwars2030.conf /etc/nginx/sites-enabled/sectorwars2030.conf
sudo -u www-data test -r /home/tradewars/client/dist/index.html && echo readable
nginx -t
systemctl reload nginx
apt install -y certbot python3-certbot-nginx
certbot --nginx -d sectorwars2030.com -d www.sectorwars2030.com --redirect
```

Same again for the admin panel with `admin.sectorwars2030.conf` and
`certbot --nginx -d admin.sectorwars2030.com --redirect`.

The site files only name the sectorwars2030 hosts and neither one is a
`default_server`, so other sites on the same nginx (tmcdonald.ca, for
one) keep their own blocks. certbot only touches the blocks for the names
passed with `-d`. `nginx -t` checks everything before the reload, and a
reload is graceful, so nothing already running drops. The `ls` step is
just to see what's there first and that no `sectorwars2030.conf` exists yet.

If the readable check prints nothing, nginx can't see into `/home/tradewars`.
`chmod o+x /home/tradewars` fixes that (it lets nginx pass through the
folder, it doesn't make the files listable).

Checks after:

* `curl -sI http://sectorwars2030.com` answers 301 to https
* `curl -s https://sectorwars2030.com/health` answers ok with the database connected
* `certbot renew --dry-run` passes
* in the game the live alerts still pop up (that's the websocket over wss)

Heads up: certbot edits the copy in `/etc/nginx/sites-available/`, not the
one in the repo. If the repo file changes later, copy it over again and rerun
the certbot command so it adds its 443 block back.

The old links (http://37.27.80.77:5173 and :5174) are closed now. Since Dec 31
ufw is on with default deny incoming and only 22, 80, 443, 3001:3005 and 4004
allowed, so 3000, 5173 and 5174 only answer on localhost, which is all nginx
needs. Any new app on its own port needs a `ufw allow` before it shows up
from outside.

## Deploys

`.github/workflows/deploy.yml` waits for CI. When CI passes on a push to
main, the deploy SSHes in, resets `/home/tradewars` to the exact commit CI
tested, builds, runs the schema step, restarts pm2 and checks `/health`. If CI
fails, nothing deploys. To redeploy current main by hand, use "Deploy to
production", "Run workflow" in the Actions tab.

Numbered migrations still get run by hand with psql after the deploy that
brings them in.

## Sockets

Socket.io connections need the player's login token (the client sends it as
`auth.token`). No token or a bad one and the connection is refused. The server
picks the rooms itself from the database: the player's own room, their
universe and their current sector. DM alerts go only to the recipient's room.

## Database backups

`.github/workflows/backup.yml` runs every night at 07:17 UTC (about 3am
Toronto) and can be run by hand from the Actions tab ("Database backup", "Run
workflow"). It SSHes in with the deploy secrets and runs
`server/scripts/backup-db.sh`, which:

* reads the DB settings from `/home/tradewars/server/.env`,
* writes `/var/backups/tradewars/<db>_<UTC time>.dump` (pg_dump custom format, folder is root only),
* checks the dump can be read back with `pg_restore --list`,
* deletes dumps older than 14 days (`KEEP_DAYS`).

The backups stay on the same server. For protection against losing the whole
machine, copy them somewhere else too (for example a Hetzner Storage Box).

### Restore

```
pm2 stop tradewars-server
pg_restore --clean --if-exists --no-owner -d tradewars /var/backups/tradewars/<file>.dump
pm2 start tradewars-server
```

To check a backup without touching the live game, restore into a scratch
database first (`createdb tradewars_check`, restore into it, inspect, drop it).

## Seasons (migration 034)

Apply once with psql: `server/src/db/migrations/034_seasons.sql`. Until then
the season features stay hidden and nothing errors.

* Admin panel: each universe card has START SEASON, EXTEND and END NOW.
* TNN warns players 7 days, 24 hours and 1 hour before the end. Extending
  restarts the warnings.
* At the end the top 100 by net worth (same formula as the leaderboard) are
  copied into the Hall of Fame, and TNN announces the podium.
* Ending a season never resets or removes ships, cargo, credits or planets.
  The universe is one persistent world; each season is a chapter inside it
  (see Season chapters below).
* Players see the season and countdown in RANKINGS (plus a Hall of Fame tab)
  and with the `season` command in BBS mode.

API:

* `GET /api/seasons/universe/:universeId` current season, history, Hall of Fame
* `GET /api/seasons/:seasonId/standings` archived final standings
* `GET /api/seasons/themes` season themes an admin can pick
* `POST /api/seasons/admin/start` `{ universeId, durationDays, name?, theme? }` (admin)
* `POST /api/seasons/admin/:id/extend` `{ days }` (admin)
* `POST /api/seasons/admin/:id/end` (admin)

## Season chapters and themes (migration 041)

Apply once with psql: `server/src/db/migrations/041_season_chapters.sql`
(additive and safe to re run). Seasons are themed chapters of one long
lasting world. Nothing resets.

* Every season started after 041 scores on net worth gained during the
  season. A snapshot of every player is taken at the start
  (`season_baselines`); late joiners are snapshotted when they arrive.
  Season 1 keeps its original net worth scoring.
* Themes live in `server/src/services/seasonThemes.ts`. Pirate Season: pirate
  flotillas 30% and salvage fields 20% of seeded events (others 10% each),
  1.5 times the TerraCorp bonus on pirate kills, and a Top Bounty Hunter
  title (most bounty credits earned during the season, ties on bounties
  claimed). Seeding rate, the 2 event cap and TerraSpace safety are unchanged.
* Admin: pick the theme in the universe card before START SEASON.
* Players: RANKINGS has a This Season tab (gains plus the title race) and
  the Hall of Fame shows titles; the BBS `season` command shows both.
* Titles are archived in `season_titles` and announced by TNN at the end.
