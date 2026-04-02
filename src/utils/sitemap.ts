// utils/sitemap.js
export const getSitemap = async () => {
  const baseUrl = 'https://247torax.com/'; // Replace with your website URL

  const pages = [
    { url: baseUrl, changefreq: 'daily', priority: 1.0 },
    { url: baseUrl + 'call-girl-sites', changefreq: 'daily', priority: 1.0 },
    { url: baseUrl + 'call-girl-near-me', changefreq: 'daily', priority: 1.0 },
    { url: baseUrl + 'top-rated-call-girl', changefreq: 'daily', priority: 1.0 },
    { url: baseUrl + 'about-us', changefreq: 'daily', priority: 1.0 },
    { url: baseUrl + 'contact-us', changefreq: 'daily', priority: 1.0 },

    // Add other static pages or dynamic routes as needed
  ];

  const allUrls = [...pages];

  const sitemapXml = generateSitemapXml(allUrls);

  const sitemapIndexXml = generateSitemapIndexXml();

  return {
    sitemapXml,
    sitemapIndexXml,
  };
};

const generateSitemapXml = (urls: any) => {
  const currentDate = new Date().toISOString();

  const xml = `
    <?xml version="1.0" encoding="UTF-8"?>
    <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xsi:schemaLocation="http://www.sitemaps.org/schemas/sitemap/0.9 http://www.sitemaps.org/schemas/sitemap/0.9/sitemap.xsd">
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

const generateSitemapIndexXml = () => {
  const currentDate = new Date().toISOString();

  const xml = `
    <?xml version="1.0" encoding="UTF-8"?>
    <sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xsi:schemaLocation="http://www.sitemaps.org/schemas/sitemap/0.9 http://www.sitemaps.org/schemas/sitemap/0.9/sitemap.xsd">
     
 
      <sitemap>
        <loc>https://247torax.com/call-girl-services-sitemap.xml</loc>
        <lastmod>${currentDate}</lastmod>
        
      </sitemap>
       <sitemap>
        <loc>https://247torax.com/sitemap-blog.xml</loc>
        <lastmod>${currentDate}</lastmod>
        
      </sitemap>
       
    </sitemapindex>
  `;

  return xml.trim();
};
