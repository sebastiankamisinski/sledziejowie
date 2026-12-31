import { existsSync, readdirSync } from 'node:fs';
import { defineConfig, type Plugin } from 'vite';

/** Lista plików z public/textures: wrzucony plik sam zastępuje teksturę proceduralną. */
const tekstury = (): Plugin => ({
  name: 'tekstury',
  resolveId: (id) => (id === 'virtual:tekstury' ? '\0tekstury' : undefined),
  load: (id) => (id === '\0tekstury' ? `export default ${JSON.stringify(existsSync('public/textures') ? readdirSync('public/textures').filter((f) => /\.(webp|png|jpe?g)$/i.test(f)) : [])}` : undefined),
});
export default defineConfig({
  base: './', plugins: [tekstury()], worker: { format: 'es', plugins: () => [tekstury()] },
  build: { target: 'es2022', chunkSizeWarningLimit: 900, rollupOptions: { input: { index: 'index.html', plan: 'plan.html' } } },
});
