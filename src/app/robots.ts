import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://novasparkdigitalmarketingagency.com';

  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/thank-you', '/thank-you-get-a-quote', '/api/', '/wp-admin'],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
