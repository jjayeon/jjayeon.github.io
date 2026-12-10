import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://autumnchiu.com',
  server: {
  host: true,
  allowedHosts: ["minibox"],
},
});