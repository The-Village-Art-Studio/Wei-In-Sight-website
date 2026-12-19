import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/seo';

/**
 * Generates /robots.txt for search engines and AI/LLM crawlers.
 * Explicitly permits major search & generative AI crawlers on all public routes
 * while keeping /admin/ and /api/ private.
 */
export default function robots(): MetadataRoute.Robots {
  const disallow = ['/admin/', '/api/'];

  const aiCrawlers = [
    'OAI-SearchBot',
    'GPTBot',
    'ChatGPT-User',
    'ClaudeBot',
    'Claude-SearchBot',
    'anthropic-ai',
    'PerplexityBot',
    'Google-Extended',
    'Applebot-Extended',
  ];

  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow,
      },
      ...aiCrawlers.map((userAgent) => ({
        userAgent,
        allow: '/',
        disallow,
      })),
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
