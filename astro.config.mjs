import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// 部署到 Cloudflare Pages 时可通过环境变量 SITE_URL 注入正式域名。
const site = process.env.SITE_URL || 'https://qingnang-medical.pages.dev';

export default defineConfig({
  site,
  output: 'static',
  integrations: [sitemap()],
  build: {
    format: 'directory',
  },
});
