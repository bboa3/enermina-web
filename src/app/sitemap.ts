import { site } from '@/config/site';
import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return ['/', '/academia/', '/fale-connosco/', '/termos/', '/politicas/'].map((path) => ({
    url: `${site.url}${path}`,
  }));
}
