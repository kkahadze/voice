import html from '../ui/index.html?raw';

export const dynamic = 'force-dynamic';

export function GET(request: Request) {
  const page = request.headers.get('oai-authenticated-user-id')
    ? html
    : html.replace('<html lang="en">', '<html lang="en" data-guest="true">');
  return new Response(page, { headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'same-origin' } });
}
