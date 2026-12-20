# misia-behaviorist

## Hosting

Needs Docker with the Compose plugin, and ports 80 and 443 open on the server.

```sh
cp .env.example .env            # set SITE_ADDRESS to your domain
docker compose up -d --build    # run again after every change to the site
```

With a domain set, Caddy obtains and renews the HTTPS certificate itself.
The domain's DNS must already point at the server.
