import { projectConfig } from "@/config/project";

const routeByModel = {
  local: "/conversao-local",
  premium: "/premium-visual",
  authority: "/autoridade-confianca"
};

export function GET() {
  const urls = projectConfig.isDemo ? [] : [`${projectConfig.productionUrl}${routeByModel[projectConfig.activeModel]}`];
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.map((url) => `\n  <url><loc>${url}</loc></url>`).join("")}\n</urlset>`;
  return new Response(body, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      ...(projectConfig.isDemo ? { "X-Robots-Tag": "noindex, nofollow" } : {})
    }
  });
}
