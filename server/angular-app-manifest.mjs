
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  inlineCriticalCss: true,
  baseHref: '/weather-app/',
  locale: undefined,
  routes: [
  {
    "renderMode": 2,
    "route": "/weather-app"
  }
],
  entryPointToBrowserMapping: undefined,
  assets: {
    'index.csr.html': {size: 447, hash: '9d83755e8ec042f92a03be6c526dfdbcad5fe840167b079267f0bc6b56ef2c38', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 960, hash: '23689b8786f3317a37bd3f8075b086f22eb302cfe231db12458c677ba6568e06', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'index.html': {size: 2999, hash: '5d1f8d85e6f0f0104032a8e00caefb42f34011b900c81da50fe34bf4096ef89b', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'styles-5INURTSO.css': {size: 0, hash: 'menYUTfbRu8', text: () => import('./assets-chunks/styles-5INURTSO_css.mjs').then(m => m.default)}
  },
};
