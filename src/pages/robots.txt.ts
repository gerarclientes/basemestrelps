import { projectConfig } from "@/config/project";

export function GET() {
  const body = projectConfig.isDemo
    ? "User-agent: *\nDisallow: /\n"
    : `User-agent: *\nAllow: /\nSitemap: ${projectConfig.productionUrl}/sitemap.xml\n`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" }
  });
}
