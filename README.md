# Rashi Fashion Group • React frontend

Use Node 24 and npm. From this folder run `npm ci` and `npm run dev`. Open http://localhost:5173 while the API runs on http://localhost:4000. Use the same host name on both sides. The client sends JSON to POST /api with credentials included.

For deployment, set VITE_API_URL to the backend's HTTPS origin without /api, run `npm run build` and deploy dist as a static site. Rebuild after changing this variable. Vite exposes VITE_ values to visitors. Never put a database connection, JWT key or SMS credentials here.

The default production build without VITE_API_URL uses same-origin /api for the disposable showcase. See the backend deployment guide for Render, Atlas and the private preview.
