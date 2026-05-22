import { test, expect } from '@playwright/test';
import fs from 'fs';
import path from 'path';

const VIEWPORTS = [
  { name: '375x667', w: 375, h: 667 },
  { name: '414x896', w: 414, h: 896 },
  { name: '768x1024', w: 768, h: 1024 },
  { name: '1024x768', w: 1024, h: 768 },
  { name: '1280x720', w: 1280, h: 720 },
  { name: '1440x900', w: 1440, h: 900 },
  { name: '1920x1080', w: 1920, h: 1080 },
];

const PAGES: { name: string; path: string }[] = [
  { name: 'home', path: '/' },
  { name: 'contacts', path: '/contacts' },
  { name: 'catalog', path: '/catalog' },
  { name: 'catalog-sku', path: '/catalog/chzkeik-mokko-traifl' },
  { name: 'faq', path: '/faq' },
  { name: 'quote', path: '/quote' },
];

type Finding = {
  viewport: string;
  page: string;
  area: string;
  detail: string;
};

const findings: Finding[] = [];

test.describe.configure({ mode: 'serial' });

test('responsive audit', async ({ browser }) => {
  test.setTimeout(20 * 60 * 1000);
  const outDir = path.join(process.cwd(), 'tests', 'e2e', 'responsive-audit');
  if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

  for (const vp of VIEWPORTS) {
    const ctx = await browser.newContext({ viewport: { width: vp.w, height: vp.h } });
    const page = await ctx.newPage();
    for (const pg of PAGES) {
      const url = `http://localhost:3010${pg.path}`;
      let loadFailed = false;
      try {
        const resp = await page.goto(url, { waitUntil: 'networkidle', timeout: 30_000 });
        if (!resp || resp.status() >= 400) {
          findings.push({
            viewport: vp.name,
            page: pg.path,
            area: 'page-load',
            detail: `page returned status ${resp ? resp.status() : 'no-response'}`,
          });
          loadFailed = true;
        }
      } catch (e) {
        findings.push({
          viewport: vp.name,
          page: pg.path,
          area: 'page-load',
          detail: `navigation failed: ${(e as Error).message.slice(0, 200)}`,
        });
        loadFailed = true;
      }
      if (loadFailed) continue;

      // Wait a tiny bit for layout
      await page.waitForTimeout(400);

      // 1. Horizontal scroll
      const { scrollW, innerW, docH } = await page.evaluate(() => ({
        scrollW: document.documentElement.scrollWidth,
        innerW: window.innerWidth,
        docH: document.documentElement.scrollHeight,
      }));
      if (scrollW > innerW) {
        findings.push({
          viewport: vp.name,
          page: pg.path,
          area: 'horizontal-scroll',
          detail: `scrollWidth=${scrollW} > innerWidth=${innerW} (overflow by ${scrollW - innerW}px)`,
        });
      }

      // 2. Find elements overflowing viewport horizontally (top offenders)
      const overflowers = await page.evaluate((vw) => {
        const all = Array.from(document.querySelectorAll('body *')) as HTMLElement[];
        const out: { tag: string; cls: string; id: string; right: number; left: number; text: string }[] = [];
        for (const el of all) {
          const r = el.getBoundingClientRect();
          if (r.width === 0 || r.height === 0) continue;
          if (r.right > vw + 1 || r.left < -1) {
            // skip if a parent already reported (basic dedupe by tagging)
            out.push({
              tag: el.tagName.toLowerCase(),
              cls: (el.className && typeof el.className === 'string') ? el.className.slice(0, 80) : '',
              id: el.id || '',
              right: Math.round(r.right),
              left: Math.round(r.left),
              text: (el.innerText || '').slice(0, 40).replace(/\s+/g, ' ').trim(),
            });
          }
        }
        // dedupe: keep top 5 by right-overflow
        const sorted = out.sort((a, b) => (b.right - vw) - (a.right - vw)).slice(0, 5);
        return sorted;
      }, vp.w);
      for (const o of overflowers) {
        findings.push({
          viewport: vp.name,
          page: pg.path,
          area: 'element-overflow',
          detail: `<${o.tag}> cls="${o.cls}" right=${o.right} (vw=${vp.w}) text="${o.text}"`,
        });
      }

      // 3. Header presence + height
      const headerInfo = await page.evaluate(() => {
        const h = document.querySelector('header');
        if (!h) return null;
        const r = h.getBoundingClientRect();
        const logo = h.querySelector('img,svg,[class*="logo" i],a[href="/"]');
        const logoR = logo ? (logo as HTMLElement).getBoundingClientRect() : null;
        return {
          height: Math.round(r.height),
          width: Math.round(r.width),
          logoVisible: !!logoR && logoR.width > 0 && logoR.height > 0,
          logoW: logoR ? Math.round(logoR.width) : 0,
        };
      });
      if (!headerInfo) {
        findings.push({ viewport: vp.name, page: pg.path, area: 'header', detail: 'no <header> found' });
      } else {
        if (headerInfo.height > 140) {
          findings.push({ viewport: vp.name, page: pg.path, area: 'header-height', detail: `header height ${headerInfo.height}px (too tall)` });
        }
        if (!headerInfo.logoVisible) {
          findings.push({ viewport: vp.name, page: pg.path, area: 'header-logo', detail: 'logo not visible/has 0 size' });
        }
      }

      // 4. H1 sanity (only on hero / first H1)
      const h1Info = await page.evaluate(() => {
        const h1 = document.querySelector('h1');
        if (!h1) return null;
        const r = h1.getBoundingClientRect();
        const cs = getComputedStyle(h1);
        return {
          width: Math.round(r.width),
          height: Math.round(r.height),
          right: Math.round(r.right),
          fontSize: cs.fontSize,
          text: (h1.textContent || '').slice(0, 60).replace(/\s+/g, ' ').trim(),
          overflow: cs.overflow,
          scrollW: (h1 as HTMLElement).scrollWidth,
          clientW: (h1 as HTMLElement).clientWidth,
        };
      });
      if (!h1Info) {
        findings.push({ viewport: vp.name, page: pg.path, area: 'h1', detail: 'no <h1> on page' });
      } else {
        if (h1Info.scrollW > h1Info.clientW + 1) {
          findings.push({
            viewport: vp.name,
            page: pg.path,
            area: 'h1-clipped',
            detail: `H1 scrollW=${h1Info.scrollW} > clientW=${h1Info.clientW} font=${h1Info.fontSize} text="${h1Info.text}"`,
          });
        }
        if (h1Info.right > vp.w + 1) {
          findings.push({
            viewport: vp.name,
            page: pg.path,
            area: 'h1-overflow',
            detail: `H1 right=${h1Info.right} > vw=${vp.w} text="${h1Info.text}"`,
          });
        }
      }

      // 5. Touchable elements too small on mobile (<=414)
      if (vp.w <= 414) {
        const smallTaps = await page.evaluate(() => {
          const sel = 'button, a, [role="button"], input[type="range"], input[type="submit"]';
          const arr = Array.from(document.querySelectorAll(sel)) as HTMLElement[];
          let small = 0;
          const examples: string[] = [];
          for (const el of arr) {
            const r = el.getBoundingClientRect();
            if (r.width === 0 || r.height === 0) continue;
            // ignore hidden
            const cs = getComputedStyle(el);
            if (cs.visibility === 'hidden' || cs.display === 'none' || cs.pointerEvents === 'none') continue;
            if (r.height < 32 || r.width < 32) {
              small++;
              if (examples.length < 3) {
                examples.push(`${el.tagName.toLowerCase()}.${(el.className && typeof el.className === 'string') ? el.className.slice(0, 30) : ''} ${Math.round(r.width)}x${Math.round(r.height)} "${(el.innerText || '').slice(0, 20)}"`);
              }
            }
          }
          return { small, examples };
        });
        if (smallTaps.small > 3) {
          findings.push({
            viewport: vp.name,
            page: pg.path,
            area: 'tap-targets',
            detail: `${smallTaps.small} tap targets <32px. e.g. ${smallTaps.examples.join(' | ')}`,
          });
        }
      }

      // 6. Section-specific checks
      if (pg.name === 'home') {
        // hero cutouts / images visible
        const hero = await page.evaluate(() => {
          const hero = document.querySelector('section, [data-section="hero"], main > *');
          if (!hero) return null;
          const imgs = Array.from(document.querySelectorAll('section img, main img')) as HTMLImageElement[];
          const heroImgs = imgs.slice(0, 4).map((i) => {
            const r = i.getBoundingClientRect();
            return { w: Math.round(r.width), h: Math.round(r.height), src: (i.currentSrc || i.src).slice(-40) };
          });
          return { heroImgs };
        });
        if (hero) {
          for (const img of hero.heroImgs) {
            if (img.w < 40 || img.h < 40) {
              findings.push({
                viewport: vp.name,
                page: pg.path,
                area: 'hero-image-small',
                detail: `hero image ${img.w}x${img.h} src=...${img.src}`,
              });
            }
          }
        }

        // HowItWorks card count per row
        const hiw = await page.evaluate(() => {
          // find heading "Як ми працюємо" or similar; fall back to component with 4 cards
          const headings = Array.from(document.querySelectorAll('h2, h3'));
          const h = headings.find((x) => /як ми працю|how it works|4 крок/i.test(x.textContent || ''));
          let container: Element | null = null;
          if (h) container = h.closest('section') || h.parentElement;
          if (!container) return null;
          // find direct children of grid
          const grids = container.querySelectorAll('[class*="grid" i]');
          let info: { childCount: number; rowGuess: number; widths: number[] } | null = null;
          for (const g of Array.from(grids)) {
            const kids = Array.from(g.children).filter((c) => (c as HTMLElement).getBoundingClientRect().height > 20);
            if (kids.length >= 3) {
              const tops = kids.map((k) => Math.round((k as HTMLElement).getBoundingClientRect().top));
              const uniqTops = Array.from(new Set(tops));
              info = {
                childCount: kids.length,
                rowGuess: uniqTops.length,
                widths: kids.slice(0, 4).map((k) => Math.round((k as HTMLElement).getBoundingClientRect().width)),
              };
              break;
            }
          }
          return info;
        });
        if (hiw) {
          // Expectations: 1024+ desktop should be 2 rows of 2 OR 1 row of 4 → rowGuess <=2
          if (vp.w >= 1024 && hiw.rowGuess > 2 && hiw.childCount === 4) {
            findings.push({
              viewport: vp.name,
              page: pg.path,
              area: 'howitworks',
              detail: `desktop HowItWorks not 2x2: rows=${hiw.rowGuess} count=${hiw.childCount}`,
            });
          }
          if (vp.w <= 414 && hiw.rowGuess < hiw.childCount) {
            findings.push({
              viewport: vp.name,
              page: pg.path,
              area: 'howitworks-mobile',
              detail: `mobile HowItWorks not 1col: rows=${hiw.rowGuess} count=${hiw.childCount} widths=${hiw.widths.join(',')}`,
            });
          }
        }

        // MarginCalc result clipped
        const marginCalc = await page.evaluate(() => {
          const sliders = Array.from(document.querySelectorAll('input[type="range"]')) as HTMLInputElement[];
          if (sliders.length === 0) return null;
          // find a big number near a slider container
          const section = sliders[0].closest('section') || sliders[0].closest('div');
          if (!section) return { sliders: sliders.length };
          const candidates = Array.from(section.querySelectorAll('*')).filter((el) => {
            const cs = getComputedStyle(el);
            const fs = parseFloat(cs.fontSize);
            return fs >= 28 && (el.textContent || '').replace(/\s/g, '').match(/\d/);
          });
          let clipped = false;
          let clipDetail = '';
          for (const c of candidates) {
            const ce = c as HTMLElement;
            if (ce.scrollWidth > ce.clientWidth + 1) {
              clipped = true;
              clipDetail = `"${(ce.innerText || '').slice(0, 30)}" sw=${ce.scrollWidth} cw=${ce.clientWidth}`;
              break;
            }
          }
          return { sliders: sliders.length, clipped, clipDetail };
        });
        if (marginCalc && marginCalc.clipped) {
          findings.push({
            viewport: vp.name,
            page: pg.path,
            area: 'margin-calc',
            detail: `result number clipped: ${marginCalc.clipDetail}`,
          });
        }

        // Delivery map render
        const delivery = await page.evaluate(() => {
          const section = Array.from(document.querySelectorAll('section')).find((s) => /достав|логіст|логист|карт|map/i.test(s.textContent || ''));
          if (!section) return null;
          const map = section.querySelector('svg, img, canvas, iframe, [class*="map" i]') as HTMLElement | null;
          if (!map) return { mapFound: false };
          const r = map.getBoundingClientRect();
          return { mapFound: true, w: Math.round(r.width), h: Math.round(r.height) };
        });
        if (delivery && !delivery.mapFound) {
          findings.push({ viewport: vp.name, page: pg.path, area: 'delivery-map', detail: 'no map element found in delivery section' });
        } else if (delivery && delivery.mapFound && (delivery.h < 80 || delivery.w < 80)) {
          findings.push({ viewport: vp.name, page: pg.path, area: 'delivery-map', detail: `map dims ${delivery.w}x${delivery.h}` });
        }
      }

      if (pg.name === 'contacts') {
        // form fields width
        const form = await page.evaluate((vw) => {
          const form = document.querySelector('form');
          if (!form) return null;
          const fields = Array.from(form.querySelectorAll('input, textarea, select')) as HTMLElement[];
          const ws = fields.map((f) => Math.round(f.getBoundingClientRect().width));
          const r = form.getBoundingClientRect();
          return { formW: Math.round(r.width), fieldWidths: ws, vw };
        }, vp.w);
        if (!form) {
          findings.push({ viewport: vp.name, page: pg.path, area: 'contacts-form', detail: 'no <form> found' });
        } else if (vp.w <= 414) {
          const tooNarrow = form.fieldWidths.filter((w) => w < form.formW * 0.8);
          if (tooNarrow.length > 0) {
            findings.push({
              viewport: vp.name,
              page: pg.path,
              area: 'contacts-form-mobile',
              detail: `${tooNarrow.length}/${form.fieldWidths.length} form fields not full-width on mobile (formW=${form.formW})`,
            });
          }
        }

        // channel cards row count
        const channels = await page.evaluate(() => {
          // look for grid of channel cards near top
          const grids = Array.from(document.querySelectorAll('[class*="grid" i]'));
          for (const g of grids) {
            const kids = Array.from(g.children).filter((c) => (c as HTMLElement).getBoundingClientRect().height > 40);
            if (kids.length >= 3 && kids.length <= 6) {
              const txt = (g as HTMLElement).innerText || '';
              if (/telegram|viber|whatsapp|пошт|email|телеф/i.test(txt)) {
                const tops = kids.map((k) => Math.round((k as HTMLElement).getBoundingClientRect().top));
                const rows = new Set(tops).size;
                return { count: kids.length, rows };
              }
            }
          }
          return null;
        });
        if (channels) {
          if (vp.w >= 1024 && channels.rows > 1 && channels.count <= 4) {
            findings.push({
              viewport: vp.name,
              page: pg.path,
              area: 'contacts-channels',
              detail: `desktop channels not 1 row: rows=${channels.rows} count=${channels.count}`,
            });
          }
        }
      }

      if (pg.name === 'faq') {
        const faqGrid = await page.evaluate(() => {
          const items = document.querySelectorAll('[class*="grid" i] > *, details, [class*="accordion" i] > *');
          const visible = Array.from(items).filter((e) => (e as HTMLElement).getBoundingClientRect().height > 30);
          if (visible.length < 2) return null;
          const tops = visible.slice(0, 8).map((k) => Math.round((k as HTMLElement).getBoundingClientRect().top));
          const rows = new Set(tops).size;
          return { count: visible.length, rows };
        });
        if (faqGrid && vp.w <= 414 && faqGrid.rows < faqGrid.count) {
          findings.push({
            viewport: vp.name,
            page: pg.path,
            area: 'faq-mobile',
            detail: `mobile FAQ not 1col: rows=${faqGrid.rows} count=${faqGrid.count}`,
          });
        }
      }

      // Footer
      const footer = await page.evaluate(() => {
        const f = document.querySelector('footer');
        if (!f) return null;
        const r = f.getBoundingClientRect();
        const cols = Array.from(f.querySelectorAll('[class*="grid" i] > *, [class*="col" i]'));
        const visible = cols.filter((c) => (c as HTMLElement).getBoundingClientRect().height > 20);
        const tops = visible.map((c) => Math.round((c as HTMLElement).getBoundingClientRect().top));
        const rows = new Set(tops).size;
        return { height: Math.round(r.height), width: Math.round(r.width), cols: visible.length, rows };
      });
      if (!footer) {
        findings.push({ viewport: vp.name, page: pg.path, area: 'footer', detail: 'no <footer>' });
      }

      // Screenshot
      try {
        await page.screenshot({
          path: path.join(outDir, `${vp.name}_${pg.name}.png`),
          fullPage: false,
        });
      } catch {}
    }
    await ctx.close();
  }

  // Write findings JSON
  fs.writeFileSync(path.join(outDir, 'findings.json'), JSON.stringify(findings, null, 2));
  console.log(`AUDIT_TOTAL=${findings.length}`);
});
