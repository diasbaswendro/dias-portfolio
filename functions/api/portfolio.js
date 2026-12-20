/**
 * Cloudflare Pages Function: GET /api/portfolio
 * Returns basic server status & links to static bundled data.
 */
export async function onRequestGet({ env }) {
  return new Response(
    JSON.stringify({
      status: "ok",
      runtime: "cloudflare-pages-functions",
      env: env.APP_ENV || "production",
      note: "Static portfolio bundle served directly from Cloudflare Edge (dist/assets/js/data.js)."
    }),
    {
      status: 200,
      headers: {
        "Content-Type": "application/json; charset=utf-8",
        "Cache-Control": "public, max-age=300"
      }
    }
  );
}