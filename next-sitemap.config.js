/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: 'https://fusionaitechnologies.com',
  generateRobotsTxt: false, // We have custom robots.txt
  generateIndexSitemap: false,
  changefreq: 'weekly',
  priority: 0.7,
  sitemapSize: 5000,
  exclude: ['/api/*', '/_next/*'],
  alternateRefs: [
    {
      href: 'https://fusionaitechnologies.com',
      hreflang: 'en',
    },
    {
      href: 'https://fusionaitechnologies.com/ar',
      hreflang: 'ar',
    },
  ],
  transform: async (config, path) => {
    // Prioritize key pages
    const highPriorityPaths = ['/', '/book-demo', '/solutions/cafm-software', '/pricing'];
    const medPriorityPaths = ['/solutions/', '/industries/', '/uae', '/saudi-arabia'];

    let priority = config.priority;
    let changefreq = config.changefreq;

    if (highPriorityPaths.some(p => path === p || path === `/ar${p}`)) {
      priority = 1.0;
      changefreq = 'daily';
    } else if (medPriorityPaths.some(p => path.includes(p))) {
      priority = 0.8;
      changefreq = 'weekly';
    }

    return {
      loc: path,
      changefreq,
      priority,
      lastmod: config.autoLastmod ? new Date().toISOString() : undefined,
      alternateRefs: config.alternateRefs ?? [],
    };
  },
};
