import { defineConfig } from 'astro/config';
import icon from 'astro-icon';

export default defineConfig({
  site: 'https://multispheresolutions.com',
  output: 'static',
  trailingSlash: 'never',
  build: { format: 'directory' },
  integrations: [
    // Only the Lucide icons actually used are inlined at build time.
    icon({ iconDir: 'src/icons' }),
  ],
});
