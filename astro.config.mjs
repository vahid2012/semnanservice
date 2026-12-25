// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';



// https://astro.build/config
export default defineConfig({
  site: 'https://semnan-service.ir',
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: 'fa',
        locales: { fa: 'fa-IR' },
      },
      filter: (page) => {
        const decoded = decodeURIComponent(page);
        for (const slug of NOINDEX_CITY_SLUGS) {
          // Exclude all city-level programmatic pages until each has verified, unique local content.
        if (/\/خودروبر\/[^/]+\/?$/.test(decoded)) return false;
        if (/\/ضایعات\/عمده\/[^/]+\/?$/.test(decoded)) return false;
        if (/\/تعمیرات\/لوازم-خانگی\/[^/]+\/[^/]+\/?$/.test(decoded)) return false;
        return true;
      },
    }),
  ],
  build: {
    format: 'directory',
  },
  prefetch: {
    prefetchAll: true,
  },
});
