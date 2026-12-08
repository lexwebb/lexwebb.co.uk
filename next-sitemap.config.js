/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: process.env.SITE_URL || "https://lexwebb.co.uk",
  generateRobotsTxt: true,
  outDir: "out",
};
