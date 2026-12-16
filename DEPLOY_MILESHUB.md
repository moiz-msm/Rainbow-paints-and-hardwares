# Deploying Rainbow Paints on MilesHub (MilesWeb)

This project runs as a unified Express + React/Vite Node.js application (replacing Vercel serverless functions & edge rewrites with native Express routing, caching, redirects, and security headers).

## Option A: MilesHub cPanel (Setup Node.js App / Phusion Passenger)

1. **Upload / Pull Repository**
   Upload your repository (excluding `node_modules`) or clone via **cPanel -> Git Version Control** into an application folder (for example `/home/<user>/rainbowpaint`).
   > **Important:** Make sure `public_html` does not contain conflicting static index files or stale `.htaccess` redirects if your primary domain maps directly to the Node.js application URL.

2. **Configure Environment Variables (`.env`)**
   Copy `.env.example` to `.env` in your app root (or enter the key-value pairs in cPanel's **Environment Variables** table):
   - `NODE_ENV=production`
   - `APP_URL=https://www.rainbowpaint.in`
   - `GEMINI_API_KEY=...`
   - `DELHIVERY_API_KEY=...`
   - `SHIPROCKET_EMAIL=...`
   - `SHIPROCKET_PASSWORD=...`
   - `RESEND_API_KEY=...`
   - `RESEND_FROM_EMAIL=Rainbow Paints <orders@rainbowpaint.in>`
   - `ADMIN_EMAIL=...`
   - `VITE_GOOGLE_MAPS_PLATFORM_KEY=...`
   - `VITE_GOOGLE_MAPS_API_KEY=...`

3. **Create the Node.js App in cPanel**
   - **Node.js version:** `20.x` (or `22.x`)
   - **Application mode:** `Production`
   - **Application root:** `/home/<user>/rainbowpaint` (your project folder)
   - **Application URL:** `rainbowpaint.in` (your domain)
   - **Application startup file:** `app.cjs` (or `build/server.cjs`)

4. **Install Dependencies & Build**
   In **cPanel -> Setup Node.js App**, click **Run NPM Install**, then click **Run JS Script** -> select `build` (or run `npm install && npm run build` inside cPanel Terminal).
   > Whenever you push new changes to GitHub, click **Update from Remote** in **Git™ Version Control**, run `build` again in **Setup Node.js App**, and click **Restart**. Because `VITE_*` variables are baked into the client bundle at build time, ensure `.env` or cPanel Environment Variables are saved before building.

5. **Restart App**
   Click **Restart** in cPanel -> **Setup Node.js App**, then verify `https://www.rainbowpaint.in/api/health` returns `{"status":"ok",...}`.

## Option B: MilesHub VPS / Cloud Server (PM2 + Nginx / Apache)

1. Install Node.js 20+ and PM2 (`npm install -g pm2`).
2. Create `.env` from `.env.example`.
3. Install, build, and launch:
   ```bash
   npm install
   npm run build
   pm2 start ecosystem.config.cjs
   pm2 save
   ```
4. Reverse-proxy HTTPS (443) traffic from Nginx/Apache to `http://127.0.0.1:3000` (passing `X-Real-IP` and `X-Forwarded-For` headers).

## Post-Migration DNS & SSL Checklist

- Point your domain `A` / `CNAME` records to your MilesHub server IP (or Cloudflare proxied record) with Force HTTPS enabled in cPanel **Domains**.
- After DNS cutover, verify in browser/curl:
  - `https://www.rainbowpaint.in/favicon.ico` returns `200 OK` (`image/x-icon`).
  - `https://www.rainbowpaint.in/c/interior-wall` returns `301` -> `/c/interior-paint`.
  - `https://www.rainbowpaint.in/blog/1` returns `404` with `X-Robots-Tag: noindex, nofollow`.
  - `https://www.rainbowpaint.in/api/health` returns `200 OK`.
