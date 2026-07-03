import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const cwd = process.cwd();
const distDir = path.join(cwd, 'dist');
const htmlPath = path.join(distDir, 'index.html');

const html = await readFile(htmlPath, 'utf-8');

const cssHrefs = [...html.matchAll(/<link\s+[^>]*rel=["']stylesheet["'][^>]*href=["']([^"']+)["'][^>]*>/g)].map(m => m[1]);
const jsSrcs = [...html.matchAll(/<script\s+[^>]*src=["']([^"']+)["'][^>]*>\s*<\/script>/g)].map(m => m[1]);

let out = html;

for (const href of cssHrefs) {
  const normalizedHref = href.startsWith('./') ? href.slice(2) : href;
  const cssPath = path.join(distDir, normalizedHref);
  const css = await readFile(cssPath, 'utf-8');
  out = out.replace(
    new RegExp(`<link\\s+[^>]*rel=["']stylesheet["'][^>]*href=["']${href.replace(/[.*+?^${}()|[\\]\\\\]/g, '\\\\$&')}["'][^>]*>`, 'g'),
    () => `<style>${css}</style>`
  );
}

out = out.replace(/type=["']module["']/g, '');
out = out.replace(/crossorigin/g, '');
out = out.replace(/href=["']\/vite\.svg["']/g, 'href="./vite.svg"');

let inlineJs = '';
for (const src of jsSrcs) {
  const normalizedSrc = src.startsWith('./') ? src.slice(2) : src;
  if (!normalizedSrc.startsWith('assets/')) continue;
  const jsPath = path.join(distDir, normalizedSrc);
  inlineJs += await readFile(jsPath, 'utf-8');
}

out = out.replace(/<script\s+[^>]*src=["'][^"']+["'][^>]*>\s*<\/script>/g, '');
out = out.replace(/<\/body>/, () => `<script>${inlineJs}</script></body>`);

await writeFile(path.join(distDir, 'prototype.html'), out, 'utf-8');
await writeFile(path.join(distDir, 'index.html'), out, 'utf-8');
