export async function GET() {
  const sitemapUrls = [
    { url: "https://clinicaergodent.es", changefreq: "daily", priority: 1 },
    { url: "https://clinicaergodent.es/service", changefreq: "daily", priority: 0.9 },
    { url: "https://clinicaergodent.es/gallery", changefreq: "daily", priority: 0.8 },
    { url: "https://clinicaergodent.es/about", changefreq: "weekly", priority: 0.8 },
    { url: "https://clinicaergodent.es/contact", changefreq: "weekly", priority: 0.9 },
    { url: "https://clinicaergodent.es/legal/privacy", changefreq: "yearly", priority: 0.3 },
    { url: "https://clinicaergodent.es/legal/terms", changefreq: "yearly", priority: 0.3 },
    { url: "https://clinicaergodent.es/legal/cookies", changefreq: "yearly", priority: 0.3 },
  ];

  // Convertimos el array a XML
  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  ${sitemapUrls
    .map(
      (item) => `
    <url>
      <loc>${item.url}</loc>
      <lastmod>${new Date().toISOString()}</lastmod>
      <changefreq>${item.changefreq}</changefreq>
      <priority>${item.priority}</priority>
    </url>
  `
    )
    .join("")}
</urlset>`;

  return new Response(sitemapXml, {
    headers: {
      "Content-Type": "application/xml",
    },
  });
}
