import { defineConfig } from 'astro/config';

export default defineConfig({
  output: 'static',
  redirects: { '/our-approach/': '/about/' },
  trailingSlash: 'always',
  devToolbar: { enabled: false },
});
