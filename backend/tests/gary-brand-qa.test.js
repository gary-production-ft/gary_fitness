import { describe, it, expect } from 'vitest';
import fs from 'fs';
import path from 'path';

describe('GARY FITNESS — Brand, Data Centralization & Asset QA', () => {
  const root = path.resolve(process.cwd(), '..');
  const siteTs = fs.readFileSync(path.join(root, 'src/data/site.ts'), 'utf8');
  const globalsCss = fs.readFileSync(path.join(root, 'src/styles/globals.css'), 'utf8');
  const indexHtml = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  const pkgJson = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));

  it('uses gary-fitness package name and GARY FITNESS SEO metadata', () => {
    expect(pkgJson.name).toBe('gary-fitness');
    expect(indexHtml).toContain('GARY FITNESS | Built Different. Train With Gary.');
    expect(indexHtml).toContain('"@type": "HealthClub"');
    expect(indexHtml).toContain('content="#060608"');
  });

  it('defines the Monochrome Platinum (#D4D4D8) + Obsidian (#060608) design system', () => {
    expect(globalsCss).toContain('--background: #060608');
    expect(globalsCss).toContain('--accent: #D4D4D8');
    expect(globalsCss).toContain('Bebas Neue');
    expect(globalsCss).toContain('Plus Jakarta Sans');
  });

  it('centralizes all Gary Fitness content in src/data/site.ts with zero old brand leakage', () => {
    expect(siteTs).toContain("name: 'GARY FITNESS'");
    expect(siteTs).toContain('Built Different. Train With Gary.');
    expect(siteTs).toContain('[REPLACE WITH REAL PHOTO]');
    expect(siteTs.toLowerCase()).not.toContain('roar extreme');
    expect(siteTs.toLowerCase()).not.toContain('nashik');
    expect(siteTs.toLowerCase()).not.toContain('unleash your inner beast');
  });

  it('includes brand SVG assets and public/images directory structure', () => {
    expect(fs.existsSync(path.join(root, 'public/favicon.svg'))).toBe(true);
    expect(fs.existsSync(path.join(root, 'public/og-image.svg'))).toBe(true);
    expect(fs.existsSync(path.join(root, 'public/images/README.md'))).toBe(true);
  });
});
