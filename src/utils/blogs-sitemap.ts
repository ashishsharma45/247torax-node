// utils/sitemap.js
export const getSitemap = async () => {
  const baseUrl = 'https://247torax.com/'; // Replace with your website URL

  const pages = [
    // { url: baseUrl, changefreq: 'daily', priority: 0.8 },
    { url: baseUrl + 'blogs', changefreq: 'daily', priority: 0.8 },
    // Add other static pages or dynamic routes as needed
    { url: baseUrl + 'blogs/escort-company-career-guide-for-success', changefreq: 'daily', priority: 0.8 },
    {
      url: baseUrl + 'blogs/understanding-the-different-types-of-sex-workers-in-kolkata',
      changefreq: 'daily',
      priority: 0.8,
    },
    {
      url: baseUrl + 'blogs/sex-medicine-for-female-a-comprehensive-guide-to-boosting-intimacy-and-confidence',
      changefreq: 'daily',
      priority: 0.8,
    },
    {
      url: baseUrl + 'blogs/safe-sex-without-condom-tips-to-prevent-pregnancy-after-unprotected-sex',
      changefreq: 'daily',
      priority: 0.8,
    },
    {
      url:
        baseUrl +
        'blogs/is-oral-sex-safe-understanding-the-benefits-risks-and-precautions-for-a-healthier-intimate-life',
      changefreq: 'daily',
      priority: 0.8,
    },
    {
      url: baseUrl + 'blogs/top-benefits-of-sex-in-a-relationship-that-strengthen-your-bond',
      changefreq: 'daily',
      priority: 0.8,
    },
    { url: baseUrl + 'blogs/a-look-at-the-escort-scene-in-chennai', changefreq: 'daily', priority: 0.8 },
    {
      url: baseUrl + 'blogs/inside-india-famous-red-light-area-stories-that-few-talk-about',
      changefreq: 'daily',
      priority: 0.8,
    },
    {
      url: baseUrl + 'blogs/sex-tips-for-women-how-to-boost-intimacy-and-confidence-in-the-bedroom',
      changefreq: 'daily',
      priority: 0.8,
    },
    {
      url: baseUrl + 'blogs/why-chennai-is-the-preferred-city-for-escort-services',
      changefreq: 'daily',
      priority: 0.8,
    },
    {
      url: baseUrl + 'blogs/how-to-find-sex-workers-in-mumbai-with-us-to-fulfill-all-your-sexual-needs',
      changefreq: 'daily',
      priority: 0.8,
    },
    { url: baseUrl + 'blogs/how-to-find-sex-workers-in-hyderabad', changefreq: 'daily', priority: 0.8 },

    {
      url: baseUrl + 'blogs/understanding-how-can-do-sex-through-escorts-in-kolkata',
      changefreq: 'daily',
      priority: 0.8,
    },

    { url: baseUrl + 'blogs/best-red-light-areas-in-india', changefreq: 'daily', priority: 0.8 },
    { url: baseUrl + 'blogs/best-red-light-area-in-bangalore-torax', changefreq: 'daily', priority: 0.8 },
    { url: baseUrl + 'blogs/top-red-light-areas-in-mumbai-torax', changefreq: 'daily', priority: 0.8 },
    {
      url: baseUrl + 'blogs/best-red-light-areas-in-chennai-torax',
      changefreq: 'daily',
      priority: 0.8,
    },
    {
      url: baseUrl + 'blogs/top-red-light-areas-in-jaipur-torax',
      changefreq: 'daily',
      priority: 0.8,
    },
    {
      url: baseUrl + 'blogs/top-red-light-areas-in-vadodara-torax',
      changefreq: 'daily',
      priority: 0.8,
    },
    { url: baseUrl + 'blogs/top-red-light-areas-in-ahmedabad-torax', changefreq: 'daily', priority: 0.8 },
    {
      url: baseUrl + 'blogs/top-red-light-areas-in-patna-torax',
      changefreq: 'daily',
      priority: 0.8,
    },
    {
      url: baseUrl + 'blogs/top-red-light-areas-in-chandigarh-torax',
      changefreq: 'daily',
      priority: 0.8,
    },
    {
      url: baseUrl + 'blogs/how-to-find-call-girls-in-hyderabad',
      changefreq: 'daily',
      priority: 0.8,
    },
    {
      url: baseUrl + 'blogs/how-to-find-call-girls-in-bangalore',
      changefreq: 'daily',
      priority: 0.8,
    },
    {
      url: baseUrl + 'blogs/how-to-find-call-girls-in-kolkata',
      changefreq: 'daily',
      priority: 0.8,
    },
    {
      url: baseUrl + 'blogs/how-to-find-call-girls-in-jaipur',
      changefreq: 'daily',
      priority: 0.8,
    },
    {
      url: baseUrl + 'blogs/how-to-find-call-girls-in-chennai',
      changefreq: 'daily',
      priority: 0.8,
    },
    {
      url: baseUrl + 'blogs/how-to-find-call-girls-in-surat',
      changefreq: 'daily',
      priority: 0.8,
    },
    {
      url: baseUrl + 'blogs/safety-tips-for-choosing-escort-services-in-bangalore-what-clients-should-know',
      changefreq: 'daily',
      priority: 0.8,
    },
    {
      url: baseUrl + 'blogs/the-role-of-escort-agencies-professionalism-ethics-and-regulation',
      changefreq: 'daily',
      priority: 0.8,
    },
    {
      url: baseUrl + 'blogs/the-benefits-of-booking-through-an-escort-agency',
      changefreq: 'daily',
      priority: 0.8,
    },
    {
      url: baseUrl + 'blogs/escort-services-in-bangalore-how-to-find-a-reliable-agency',
      changefreq: 'daily',
      priority: 0.8,
    },
    {
      url: baseUrl + 'blogs/luxury-and-discretion-exploring-escort-services-in-hyderabad',
      changefreq: 'daily',
      priority: 0.8,
    },
    {
      url: baseUrl + 'blogs/how-escort-agencies-are-enhancing-client-safety-and-satisfaction',
      changefreq: 'daily',
      priority: 0.8,
    },
    {
      url: baseUrl + 'blogs/unveiling-hyderabads-charm-with-the-best-hyderabad-escort-service',
      changefreq: 'daily',
      priority: 0.8,
    },
    {
      url: baseUrl + 'blogs/discover-companionship-with-elite-escort-service-in-bangalore',
      changefreq: 'daily',
      priority: 0.8,
    },
    {
      url: baseUrl + 'blogs/discover-unforgettable-moments-with-escort-service-in-chennai',
      changefreq: 'daily',
      priority: 0.8,
    },
    {
      url: baseUrl + 'blogs/feel-the-pulse-of-hyderabad-with-the-finest-escort-services-in',
      changefreq: 'daily',
      priority: 0.8,
    },
    {
      url: baseUrl + 'blogs/experience-premier-escort-services-in-kolkata-with-toarx',
      changefreq: 'daily',
      priority: 0.8,
    },
    {
      url: baseUrl + 'blogs/is-escort-service-legal-or-not-navigating-indias-legal-landscape',
      changefreq: 'daily',
      priority: 0.8,
    },
    {
      url: baseUrl + 'blogs/exploring-escort-services-in-pune-beyond-the-red-light-area-pune',
      changefreq: 'daily',
      priority: 0.8,
    },
    {
      url: baseUrl + 'blogs/how-many-types-of-sex-services-are-available-in-kolkata',
      changefreq: 'daily',
      priority: 0.8,
    },
  ];

  const allUrls = [...pages];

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
