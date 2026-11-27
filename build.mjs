// Tüm CSS ve JS dosyalarını tek bir dist/index.html dosyasında birleştirir.
// Kullanım: node build.mjs
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const html = readFileSync('index.html', 'utf8')
  .replace(/<link rel="stylesheet" href="([^"]+)" \/>/g, (_, file) => {
    return `<style>\n${readFileSync(file, 'utf8')}</style>`;
  })
  .replace(/<script src="([^"]+)"><\/script>/g, (_, file) => {
    return `<script>\n${readFileSync(file, 'utf8')}</script>`;
  });

mkdirSync('dist', { recursive: true });
writeFileSync('dist/index.html', html);
console.log(`dist/index.html (${(html.length / 1024).toFixed(0)} KB)`);
