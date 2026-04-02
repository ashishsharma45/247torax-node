// utils/sitemap.js
import settings from '@/settings.js';
export const getSitemap = async () => {
  const baseUrl = 'https://247torax.com/'; // Replace with your website URL

  const pages = [
    // { url: baseUrl, changefreq: 'daily', priority: 0.8 },
    { url: baseUrl + 'male-escorts', changefreq: 'daily', priority: 0.8 },

    // Add other static pages or dynamic routes as needed
  ];

  const maleEscortsUrls = settings.state.map((state: any) => ({
    url: `${baseUrl}male-escorts/${state.slug}`,
    changefreq: 'monthly',
    priority: 0.8,
  }));

  const maleEscortsCityUrls = settings.city.map((city: any) => ({
    url: `${baseUrl}male-escorts/${city.value}`,
    changefreq: 'monthly',
    priority: 0.8,
  }));

  const allUrls = [...pages, ...maleEscortsUrls, ...maleEscortsCityUrls];

  const sitemapXml = generateSitemapXml(allUrls);

  return sitemapXml;
};

const generateSitemapXml = (urls: any) => {
  const currentDate = new Date().toISOString();

  const xml = `
    <?xml version="1.0" encoding="UTF-8"?>
    <urlset  xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
    xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
    xsi:schemaLocation="http://www.sitemaps.org/schemas/sitemap/0.9
          http://www.sitemaps.org/schemas/sitemap/0.9/sitemap.xsd">


      ${urls
        .map(
          (url: any) => `
          <url>
            <loc>${url.url}</loc>
            <lastmod>${currentDate}</lastmod>
            <changefreq>${url.changefreq}</changefreq>
            <priority>${url.priority}</priority>
          </url>
        `,
        )
        .join('')}
    </urlset>
  `;

  return xml.trim();
};
