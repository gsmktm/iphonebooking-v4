import { describe, expect, it, vi } from 'vitest';
import { sitemap } from '../apps/api/server/services/seo.js';

vi.mock('../apps/api/server/db.js', () => ({
  db: {
    product: { findMany: async () => [] },
    category: { findMany: async () => [] },
    cMSPage: { findMany: async () => [] },
    store: { findMany: async () => [] },
  },
}));
vi.mock('../apps/api/server/config.js', () => ({
  config: { publicOrigin: 'https://iphonebooking.com' },
  webDistPath: '',
}));

describe('storefront sitemap', () => {
  it('lists public pages and omits noindex routes', async () => {
    const send = vi.fn();
    const response = { type: () => ({ send }) };
    type Args = Parameters<typeof sitemap>;
    await sitemap({} as Args[0], response as unknown as Args[1]);
    const xml = send.mock.calls[0][0] as string;
    expect(xml).toContain('<loc>https://iphonebooking.com/store</loc>');
    expect(xml).toContain('<loc>https://iphonebooking.com/repair</loc>');
    expect(xml).not.toContain('<loc>https://iphonebooking.com/search</loc>');
  });
});
