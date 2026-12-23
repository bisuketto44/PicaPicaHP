require = require('esm')(module);
const {
  routes
} = require('./src/router');

var sitemapRoutes = routes.map(x => ({
  path: `/#${x.path}`
}))

module.exports = {
  outputDir: 'docs',
  assetsDir: './',
  publicPath: './',
  pluginOptions: {
    sitemap: {
      baseURL: 'https://master--picapicahp.netlify.app',
      routes: sitemapRoutes,
    }
  }
}