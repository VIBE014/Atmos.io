// Vercel Edge Function — routes /api/* → api.weatherapi.com/v1/*
// and injects the API key server-side so it never reaches the browser.
/// <reference types="node" />
export const config = { runtime: 'edge' };

export default async function handler(req: Request): Promise<Response> {
  const incoming = new URL(req.url);

  // /api/forecast.json → https://api.weatherapi.com/v1/forecast.json
  const target = new URL(
    'https://api.weatherapi.com/v1' + incoming.pathname.replace(/^\/api/, ''),
  );

  // Forward all query params except any stray "key".
  incoming.searchParams.forEach((value, key) => {
    if (key !== 'key') target.searchParams.set(key, value);
  });

  // Key comes from Vercel's environment variables — never hardcode it here.
  target.searchParams.set('key', process.env.WEATHER_API_KEY ?? '');

  const upstream = await fetch(target.toString(), {
    headers: { accept: 'application/json' },
  });

  return new Response(upstream.body, {
    status: upstream.status,
    headers: {
      'content-type': 'application/json',
      'cache-control': 'public, max-age=300, stale-while-revalidate=600',
    },
  });
}