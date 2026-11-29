// Makes a copy of the built site (dist/) that works as a private preview link.
// The preview host serves files from a sub-folder, so links like "/goa-edition" are rewritten
// to relative file names like "goa-edition.html". The real site in dist/ is not changed.
// Usage: npm run build && npm run preview:link
import { cpSync, mkdirSync, readdirSync, readFileSync, renameSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { join, relative } from 'node:path';

const SRC = 'dist';
const OUT = 'preview-dist';

rmSync(OUT, { recursive: true, force: true });
cpSync(SRC, OUT, { recursive: true });
// The preview host reserves names starting with "_", so Astro's "_astro" folder is renamed "assets".
renameSync(join(OUT, '_astro'), join(OUT, 'assets'));

const pages = readdirSync(OUT)
  .filter((f) => f.endsWith('.html'))
  .map((f) => f.replace(/\.html$/, ''));

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? walk(path) : [path];
  });
}

for (const file of walk(OUT)) {
  if (file.endsWith('.html')) {
    let html = readFileSync(file, 'utf8');
    html = html.replace(/(href|src)="\/_astro\//g, '$1="assets/');
    html = html.replace(/(href|src|poster)="\/images\//g, '$1="images/');
    html = html.replace(/href="\/"/g, 'href="index.html"');
    // The preview host can't load Fontshare, so Sentient comes from a private copy kept outside the repository
    // (set SENTIENT_FONT to its path). It is never added to the project itself.
    if (process.env.SENTIENT_FONT && html.includes('data-sentient')) {
      html = html.replace(
        /<link rel="stylesheet" href="https:\/\/api\.fontshare\.com[^>]*>/,
        "<style>@font-face{font-family:'Sentient';src:url('fonts/Sentient-Light.woff2') format('woff2');font-weight:300;font-display:swap}</style>",
      );
    }
    for (const page of pages) {
      html = html.replaceAll(`href="/${page}"`, `href="${page}.html"`);
    }
    writeFileSync(file, html);
  } else if (file.endsWith('.css')) {
    // Stylesheets live in assets/, next to the font files they load.
    // Fonts kept in public/fonts/ sit one level up from assets/.
    const css = readFileSync(file, 'utf8')
      .replace(/url\(\/_astro\//g, 'url(')
      .replace(/url\(\/fonts\//g, 'url(../fonts/');
    writeFileSync(file, css);
  }
}

if (process.env.SENTIENT_FONT) {
  mkdirSync(join(OUT, 'fonts'), { recursive: true });
  cpSync(process.env.SENTIENT_FONT, join(OUT, 'fonts', 'Sentient-Light.woff2'));
}

console.log(`Preview copy written to ${OUT}/ (${walk(OUT).length} files): ${relative('.', OUT)}`);
