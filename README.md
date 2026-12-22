# Rashi Fashion Group • React frontend

Use Node 24 and npm. From this folder run `npm ci` and `npm run dev`. Open http://localhost:5173 while the API runs on http://localhost:4000. Use the same host name on both sides. The React app starts in src/main.jsx. App.jsx handles role navigation with React Router. Components and pages use src/services/api.js for authenticated requests under /api.

For deployment, set VITE_API_URL to the backend's HTTPS origin without /api, run `npm run build` and deploy dist as a static site. Rebuild after changing this variable. Vite exposes VITE_ values to visitors. Never put a database connection, JWT key or private credentials here.

## Docker / VPS

Build and run the production image. `VITE_API_URL` is embedded into the frontend
when the image is built, so set it to the public HTTPS backend origin without
`/api` (or leave it empty when the API is served from the same origin):

```sh
docker build --build-arg VITE_API_URL=https://api.example.com -t rashi-frontend .
docker run -d --name rashi-frontend --restart unless-stopped -p 8080:80 rashi-frontend
```

Put your VPS TLS reverse proxy in front of port `8080`, or publish the container
on an internal Docker network and let the host Nginx proxy to it. The included
`nginx.conf` handles React Router routes, static asset caching, compression, and
the `/healthz` health check. Rebuild the image whenever `VITE_API_URL` changes.

The default production build without VITE_API_URL uses same-origin /api for the disposable showcase. See the backend deployment guide for Atlas and the private preview.

## Hostinger VPS

Set the repository Actions variable `VITE_API_URL` to the public HTTPS API
origin before building. The workflow uploads the built site as the
`rashi-frontend` artifact.

To enable deployment on pushes to `main`, set the repository variable
`VPS_DEPLOY_ENABLED=true`. In the GitHub `production` environment, set
`VPS_HOST` and `VPS_USER` and add the `VPS_SSH_KEY` and `VPS_KNOWN_HOSTS`
secrets. Give the deploy account write access to `/var/www/rashi-crm/` and
point the Nginx frontend site at that directory.
