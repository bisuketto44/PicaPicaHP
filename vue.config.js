require = require('esm')(module);
const { routes } = require('./src/router');
const { siteUrl } = require('./src/site');

module.exports = {
  outputDir: 'docs',
  assetsDir: './',
  publicPath: './',
  pluginOptions: {
    sitemap: {
      baseURL: siteUrl,
      routes: routes.map(x => ({ path: x.path })),
    }
  }
}
