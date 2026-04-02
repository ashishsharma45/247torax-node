// utils/sitemap.js
import settings from '@/settings.js';
export const getSitemap = async () => {
  const baseUrl = 'https://247torax.com/'; // Replace with your website URL

  const pages = [
    // { url: baseUrl, changefreq: 'daily', priority: 0.8 },
    { url: baseUrl, changefreq: 'daily', priority: 1.0 },
    { url: baseUrl + 'call-girl-sites', changefreq: 'daily', priority: 1.0 },
    { url: baseUrl + 'call-girl-near-me', changefreq: 'daily', priority: 1.0 },
    { url: baseUrl + 'top-rated-call-girl', changefreq: 'daily', priority: 1.0 },
    { url: baseUrl + 'about-us', changefreq: 'daily', priority: 1.0 },
    { url: baseUrl + 'contact-us', changefreq: 'daily', priority: 1.0 },
    { url: baseUrl + 'escorts', changefreq: 'daily', priority: 0.8 },
    // Add other static pages or dynamic routes as needed
  ];

  const escortsUrls = settings.state.map((state: any) => ({
    url: `${baseUrl}escorts/${state.slug}`,
    changefreq: 'monthly',
    priority: 0.8,
  }));

  const escortsCityUrls = settings.city.map((city: any) => {
    return {
      url: `${baseUrl}escorts/${city.value}`,
      changefreq: 'monthly',
      priority: 0.8,
    };
  });

  const allUrls = [...pages, ...escortsUrls, ...escortsCityUrls];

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
            <priority>${url.priority}</priority>
          </url>
        `,
        )
        .join('')}
    </urlset>
  `;

  return xml.trim();
};
