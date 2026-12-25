var proxyMiddleware = require('http-proxy-middleware').createProxyMiddleware;

module.exports = {
  port: 3000,
  open: false,
  files: ["./dist/**/*.{html,css,js,less}"],
  server: {
    baseDir: './dist',
    routes: {
      '/upload': '../testenv/upload'
    },
    middleware: {
      1: proxyMiddleware('/api', {
        target: 'http://localhost:5001',
        changeOrigin: true   // for vhosted sites, changes host header to match to target's host
      })
    }
  }
};
