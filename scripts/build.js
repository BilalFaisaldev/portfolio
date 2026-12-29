import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

const indexPath = path.join(rootDir, 'index.html');
const originalHtml = fs.readFileSync(indexPath, 'utf-8');

// Ensure source index.html references /src/main.jsx for Vite build
let buildHtml = originalHtml;
if (buildHtml.includes('assets/index.js')) {
  buildHtml = buildHtml
    .replace(/<script type="module" crossorigin src="\.\/assets\/index\.js"><\/script>\s*/g, '')
    .replace(/<link rel="stylesheet" crossorigin href="\.\/assets\/index\.css">\s*/g, '');
  if (!buildHtml.includes('/src/main.jsx')) {
    buildHtml = buildHtml.replace(
      '<div id="root"></div>',
      '<div id="root"></div>\n    <script type="module" src="/src/main.jsx"></script>'
    );
  }
}

fs.writeFileSync(indexPath, buildHtml, 'utf-8');

try {
  console.log('Executing Vite production build...');
  execSync('npx vite build', { stdio: 'inherit', cwd: rootDir });

  // Sync dist to root and docs for GitHub Pages compatibility
  const distHtml = path.join(rootDir, 'dist', 'index.html');
  const docsHtml = path.join(rootDir, 'docs', 'index.html');
  fs.copyFileSync(distHtml, indexPath);
  fs.copyFileSync(distHtml, docsHtml);

  const distAssets = path.join(rootDir, 'dist', 'assets');
  const rootAssets = path.join(rootDir, 'assets');
  const docsAssets = path.join(rootDir, 'docs', 'assets');

  fs.cpSync(distAssets, rootAssets, { recursive: true, force: true });
  fs.cpSync(distAssets, docsAssets, { recursive: true, force: true });

  const distVideos = path.join(rootDir, 'dist', 'videos');
  const rootVideos = path.join(rootDir, 'videos');
  const docsVideos = path.join(rootDir, 'docs', 'videos');

  if (fs.existsSync(distVideos)) {
    fs.cpSync(distVideos, rootVideos, { recursive: true, force: true });
    fs.cpSync(distVideos, docsVideos, { recursive: true, force: true });
  }

  console.log('✓ Vite build and GitHub Pages assets & videos synced successfully!');
} catch (err) {
  fs.writeFileSync(indexPath, originalHtml, 'utf-8');
  console.error('Build error:', err);
  process.exit(1);
}
