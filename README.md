# misia-behaviorist

## Hosting

Runs on CasaOS, or any server with Docker and the Compose plugin.

```sh
docker compose up -d --build    # run again after every change to the site
```

The site is served over plain HTTP at `http://<server-ip>:8090`. To use another
port, copy `.env.example` to `.env` and change `HTTP_PORT`.

For a public domain with HTTPS, put a reverse proxy or tunnel in front of that port.
