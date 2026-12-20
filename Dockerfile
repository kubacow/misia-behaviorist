FROM caddy:2-alpine

COPY Caddyfile /etc/caddy/Caddyfile
COPY index.html /srv/
COPY pages /srv/pages
COPY components /srv/components
COPY js /srv/js
COPY style /srv/style
COPY assets /srv/assets
COPY swanora-velora-font/*.ttf /srv/swanora-velora-font/
