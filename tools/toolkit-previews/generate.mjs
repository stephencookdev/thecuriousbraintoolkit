import { chromium } from 'playwright';
import { readFile, mkdir } from 'node:fs/promises';
import { spawnSync } from 'node:child_process';
import { tmpdir, homedir } from 'node:os';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const source = resolve(process.argv[2] ?? join(homedir(), 'Downloads'));
const output = resolve(process.argv[3] ?? 'output/toolkit-previews');
const work = join(tmpdir(), 'curious-brain-preview-pages');
const python = process.env.PREVIEW_PYTHON || 'python3';
const result = spawnSync(python, [join(here, 'render-pages.py'), source, work], { stdio: 'inherit' });
if (result.status !== 0) process.exit(result.status || 1);
await mkdir(output, { recursive: true });
const toolkits = JSON.parse(await readFile(join(here, 'toolkits.json'), 'utf8'));
const browser = await chromium.launch({ headless: true });
try {
  const page = await browser.newPage({ viewport: { width: 1000, height: 650 }, deviceScaleFactor: 2 });
  for (const [slug, toolkit] of Object.entries(toolkits)) {
    const images = await Promise.all(toolkit.pages.map(async number => `data:image/png;base64,${(await readFile(join(work, slug, `${number}.png`))).toString('base64')}`));
    const sheets = images.map((src, i) => {
      const progress = i / (images.length - 1);
      // Stable, small offsets keep the arrangement lively across repeated renders.
      const seed = [...slug].reduce((value, char) => value * 31 + char.charCodeAt(0) | 0, 17);
      const jitter = (salt) => { const x = Math.sin(seed + i * 91.7 + salt * 37.1) * 43758.5453; return (x - Math.floor(x)) * 2 - 1; };
      const left = 58 + progress * 565 + (i === 0 ? 0 : jitter(1) * 5);
      const angle = -8 + progress * 16 + (i === 0 ? 0 : jitter(2) * 1.2);
      const top = 70 - 20 * Math.sin(Math.PI * progress) + (i === 0 ? 0 : jitter(3) * 6);
      const scale = i === 0 ? 1.09 : 1;
      const z = i === 0 ? 20 : i === images.length - 1 ? 21 : i;
      return `<img style="left:${left}px;top:${top}px;transform:rotate(${angle}deg) scale(${scale});z-index:${z}" src="${src}">`;
    }).join('');
    await page.setContent(`<style>html,body{margin:0;background:transparent} #canvas{width:1000px;height:650px;position:relative;overflow:hidden} img{position:absolute;width:330px;height:477px;object-fit:fill;background:white;box-shadow:0 3px 9px #0003;border:1px solid #ddd}</style><div id="canvas">${sheets}</div>`);
    await page.locator('img').last().waitFor();
    await page.evaluate(() => Promise.all([...document.images].map(image => image.decode())));
    await page.locator('#canvas').screenshot({ path: join(output, `${slug}.png`), omitBackground: true });
    console.log(`Created ${join(output, `${slug}.png`)}`);
  }
} finally { await browser.close(); }
