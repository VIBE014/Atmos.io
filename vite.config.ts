import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const apiKey = env.WEATHER_API_KEY ?? '';

  return {
    plugins: [react()],
    server: {
      proxy: {
        // Dev-only proxy: injects the API key server-side so it never
        // reaches the browser bundle.
        '/api': {
          target: 'https://api.weatherapi.com',
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/api/, '/v1'),
          configure: (proxy) => {
            proxy.on('proxyReq', (proxyReq) => {
              const url = new URL(proxyReq.path, 'https://api.weatherapi.com');
              url.searchParams.set('key', apiKey);
              proxyReq.path = url.pathname + url.search;
            });
          },
        },
      },
    },
  };
});