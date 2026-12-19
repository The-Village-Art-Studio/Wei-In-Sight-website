import { NextResponse } from 'next/server';
import { SITE_URL } from '@/lib/seo';

/**
 * POST /api/indexnow
 * Pushes updated URLs to IndexNow (Bing, ChatGPT Search, Yandex, Seznam, Naver).
 * Requires INDEXNOW_KEY and optionally INDEXNOW_SECRET env vars in Vercel.
 */
export async function POST(request: Request) {
  const key = process.env.INDEXNOW_KEY;
  if (!key) {
    return NextResponse.json(
      { error: 'INDEXNOW_KEY is not configured in environment variables.' },
      { status: 501 }
    );
  }

  const secret = process.env.INDEXNOW_SECRET;
  if (secret) {
    const authHeader = request.headers.get('authorization');
    if (authHeader !== `Bearer ${secret}`) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
  }

  try {
    const body = await request.json().catch(() => ({}));
    const rawUrls: string[] = Array.isArray(body.urls) && body.urls.length > 0
      ? body.urls
      : [SITE_URL];

    const host = new URL(SITE_URL).host;
    const urlList = rawUrls.map((u) =>
      u.startsWith('http') ? u : `${SITE_URL}${u.startsWith('/') ? u : `/${u}`}`
    );

    const res = await fetch('https://api.indexnow.org/IndexNow', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify({
        host,
        key,
        keyLocation: `${SITE_URL}/indexnow-key.txt`,
        urlList,
      }),
    });

    return NextResponse.json({
      submitted: urlList.length,
      status: res.status,
      ok: res.ok,
    });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'IndexNow submission failed' },
      { status: 500 }
    );
  }
}

/**
 * GET /api/indexnow?key=...
 * Serves the IndexNow verification key when queried by Bing/IndexNow.
 */
export async function GET(request: Request) {
  const key = process.env.INDEXNOW_KEY;
  const { searchParams } = new URL(request.url);
  if (!key || searchParams.get('key') !== key) {
    return new Response('Not Found', { status: 404 });
  }
  return new Response(key, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
