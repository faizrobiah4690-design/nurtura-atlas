import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import type { Plugin } from 'vite';

/** Emit a static HTML shell per main route with route-specific title,
 *  description, canonical and social tags, so crawlers that do not run JS
 *  still see distinct metadata. The SPA bundle is shared unchanged. */
const SEO_ROUTE_SHELLS: { path: string; title: string; description: string }[] = [
  { path: 'start/curriculum', title: 'Mula Di Sini: Kurikulum Keibubapaan 7 Langkah | Nurtura Atlas', description: 'Kurikulum keibubapaan 7 langkah ikut rentak sendiri, tanpa tarikh akhir dan tanpa streak. Sains perkembangan, amalan praktikal dan tarbiyah Islam dalam BM & English.' },
  { path: 'playbooks', title: 'Playbook Saat Genting: 18 Skrip Tenang Untuk Ibu Bapa | Nurtura Atlas', description: '18 playbook saat genting: tantrum, disiplin tanpa menjerit, gaduh adik-beradik, tidur, skrin dan remaja. Mod 2 AM Quick Rescue dengan skrip ayat siap guna (BM & English).' },
  { path: 'studio/brain', title: 'Studio Amalan Keibubapaan: 6 Makmal Interaktif | Nurtura Atlas', description: 'Enam makmal interaktif untuk berlatih: keadaan otak anak, senario harian, roda tarbiyah 7 teras, penterjemah skrip, neurobiologi kasih sayang dan reset tenang.' },
  { path: 'library', title: 'Atlas 50 Buku Keibubapaan: Sains, Amalan & Islam | Nurtura Atlas', description: '50 buku keibubapaan utama diringkaskan untuk ibu bapa sibuk: sains otak, amalan praktikal dan tarbiyah Islam, dengan skrip saat genting dan konteks Malaysia.' },
  { path: 'parents', title: 'Untuk Abi & Ummi: Panduan Ibu Bapa, Pasangan & Ibu Bapa Tunggal | Nurtura Atlas', description: 'Panduan untuk ibu dan ayah: peranan abi dan ummi, keibubapaan bersama, ibu bapa tunggal, membaiki selepas hilang sabar, syura keluarga dan talian bantuan Malaysia.' },
  { path: 'compass', title: 'Kompas Usia: Panduan Anak Dari Bayi Hingga Dewasa | Nurtura Atlas', description: 'Apa yang normal dan apa yang anak perlukan pada setiap peringkat: bayi, toddler, awal kanak-kanak, pertengahan, remaja dan dewasa, termasuk penanda tarbiyah Islam.' },
  { path: 'convergence', title: 'Titik Temu: Di Mana Sains, Amalan & Islam Sependapat | Nurtura Atlas', description: 'Prinsip keibubapaan yang disokong serentak oleh sains perkembangan, amalan pengamal dan tarbiyah Islam, dihimpunkan dalam satu tempat.' },
  { path: 'special-needs', title: 'Anak Istimewa: ADHD, Autisme, Disleksia & Laluan Malaysia | Nurtura Atlas', description: 'Panduan tenang untuk ibu bapa anak ADHD, autisme, disleksia, lewat bercakap dan keperluan sensori, termasuk laluan penilaian dan sokongan di Malaysia.' },
  { path: 'quick-guide', title: 'Panduan Pantas Tabiat Harian Keluarga | Nurtura Atlas', description: 'Tabiat kecil harian yang menenangkan rumah: urus karenah, rutin dan batas, hubungan dan akhlak, dengan poster siap kongsi dalam BM & English.' },
  { path: 'kitchen', title: 'Dapur Keluarga: Resipi & Pemakanan Ikut Usia Anak | Nurtura Atlas', description: 'Resipi keluarga dan panduan pemakanan ikut peringkat usia anak, keselamatan dapur dan stok pantri, dalam Bahasa Melayu & English.' },
];

function seoRouteShells(): Plugin {
  return {
    name: 'nurtura-seo-route-shells',
    apply: 'build',
    closeBundle() {
      const dist = join(process.cwd(), 'dist');
      const base = readFileSync(join(dist, 'index.html'), 'utf8');
      const site = 'https://nurtura-atlas.myedulab.workers.dev';
      for (const route of SEO_ROUTE_SHELLS) {
        const canonical = `${site}/${route.path}`;
        const esc = (v: string) => v.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
        let html = base
          .replace(/<title>[^<]*<\/title>/, `<title>${esc(route.title)}</title>`)
          .replace(/(<meta name="description" content=")[^"]*(")/, `$1${esc(route.description)}$2`)
          .replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${canonical}$2`)
          .replace(/(<link rel="alternate" hreflang="ms-MY" href=")[^"]*(")/, `$1${canonical}?lang=bm$2`)
          .replace(/(<link rel="alternate" hreflang="en" href=")[^"]*(")/, `$1${canonical}?lang=en$2`)
          .replace(/(<link rel="alternate" hreflang="x-default" href=")[^"]*(")/, `$1${canonical}$2`)
          .replace(/(<meta property="og:url" content=")[^"]*(")/, `$1${canonical}$2`)
          .replace(/(<meta property="og:title" content=")[^"]*(")/, `$1${esc(route.title)}$2`)
          .replace(/(<meta property="og:description" content=")[^"]*(")/, `$1${esc(route.description)}$2`)
          .replace(/(<meta name="twitter:title" content=")[^"]*(")/, `$1${esc(route.title)}$2`)
          .replace(/(<meta name="twitter:description" content=")[^"]*(")/, `$1${esc(route.description)}$2`);
        const dir = join(dist, route.path);
        mkdirSync(dir, { recursive: true });
        writeFileSync(join(dir, 'index.html'), html);
      }
    },
  };
}


export default defineConfig({
  plugins: [react(), tailwindcss(), seoRouteShells()],
  build: {
    target: 'es2022',
    sourcemap: false,
    chunkSizeWarningLimit: 700,
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom', 'lucide-react'],
          'books-science': ['./src/data/books/science-1.ts', './src/data/books/science-2.ts'],
          'books-practice': ['./src/data/books/practice.ts'],
          'books-islamic': ['./src/data/books/islamic.ts'],
          'synthesis-data': [
            './src/data/stages.ts',
            './src/data/playbooks.ts',
            './src/data/convergence.ts',
            './src/data/abiUmmi.ts',
            './src/data/curriculum.ts',
            './src/data/sacredWisdom.ts',
            './src/data/interactiveLabs.ts',
            './src/data/neurobiologyLove.ts',
            './src/data/insightSparks.ts',
            './src/data/audioCatalog.ts',
          ],
        },
      },
    },
  },
});
