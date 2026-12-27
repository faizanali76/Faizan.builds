import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

async function render(pathname = "/") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}-${pathname}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request(`http://localhost${pathname}`, {
      headers: {
        accept: "text/html",
        host: "faizan.test",
        "x-forwarded-host": "faizan.test",
        "x-forwarded-proto": "https",
      },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("server-renders Faizan Ali's personalized portfolio shell", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<title>Faizan Ali - Software Engineer<\/title>/i);
  assert.match(html, /aria-label="Faizan Ali"/);
  assert.match(html, /BASED IN LAHORE \/\/ WORKING GLOBALLY/);
  assert.match(html, /OUTPOST/);
  assert.match(html, /TX SUPER KIDS/);
  assert.match(html, /I CARE ABOUT BUILDING PRODUCTS/);
  assert.match(html, /CLIENT PROOF/);
  assert.match(html, /<section id="hero"/);
  assert.match(html, /<section id="work"/);
  assert.match(html, /<section id="services"/);
  assert.match(html, /<section id="about"/);
  assert.match(html, /<section id="contact"/);
  assert.match(html, /MANOLO HOFMANN/);
  assert.match(html, /RAJESH NIMALA/);
  assert.match(html, /faizan-portrait\.jpg/);
  assert.doesNotMatch(html, /BUDGET \(USD\)/);
});

test("server-renders both project case studies", async () => {
  const [outpostResponse, txResponse] = await Promise.all([
    render("/work/outpost"),
    render("/work/tx-super-kids"),
  ]);
  assert.equal(outpostResponse.status, 200);
  assert.equal(txResponse.status, 200);

  const [outpostHtml, txHtml] = await Promise.all([
    outpostResponse.text(),
    txResponse.text(),
  ]);
  assert.match(outpostHtml, /REMOTE DOES NOT ALWAYS MEAN OPEN TO PAKISTAN/);
  assert.match(outpostHtml, /SPRING BOOT/);
  assert.match(txHtml, /APPROVAL IS A STATE MODEL/);
  assert.match(txHtml, /IN PRODUCTION/);
});

test("server-renders the AI project case studies", async () => {
  for (const [path, heading] of [
    ["/work/engram", /THE REASONS GET LOST/],
    ["/work/seo-brain", /9,435 KEPT/],
    ["/work/content-funnel", /A REVIEW LOOP DESIGNED TO FINISH/],
  ]) {
    const response = await render(path);
    assert.equal(response.status, 200);
    const html = await response.text();
    assert.match(html, heading);
    for (const [, src] of html.matchAll(/src="(\/assets\/work\/[^"]+)"/g)) {
      await access(new URL(`../public${src}`, import.meta.url));
    }
  }
});

test("contact form posts to the API instead of opening a mail app", async () => {
  const page = await readFile(new URL("../app/page.tsx", import.meta.url), "utf8");
  assert.match(page, /fetch\("\/api\/contact"/);
  assert.doesNotMatch(page, /window\.location\.href = .mailto/);
});

test("ships local fonts, real motion assets, and the exact TV frames", async () => {
  const [page, layout, css, packageJson] = await Promise.all([
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/globals.css", import.meta.url), "utf8"),
    readFile(new URL("../package.json", import.meta.url), "utf8"),
  ]);

  assert.match(page, /from "gsap"/);
  assert.match(page, /from "lenis"/);
  assert.match(page, /ScrollTrigger/);
  assert.doesNotMatch(page, /sessionStorage/);
  assert.match(page, /prefers-reduced-motion/);
  assert.match(page, /Asia\/Karachi/);
  assert.match(page, /hero-screen\.mp4/);
  assert.match(page, /credits-track/);
  assert.match(layout, /Faizan Ali - Software Engineer/);
  assert.match(layout, /x-forwarded-host/);
  assert.match(css, /@font-face/);
  assert.match(css, /font-family:\s*"Inspiration"/);
  assert.match(css, /mix-blend-mode:\s*difference/);
  assert.match(css, /prefers-reduced-motion:\s*reduce/);
  assert.match(packageJson, /"gsap": "3\.13\.0"/);
  assert.match(packageJson, /"lenis": "1\.3\.17"/);
  assert.doesNotMatch(
    page + layout + packageJson,
    /codex-preview|SkeletonPreview|react-loading-skeleton|next\/font/,
  );

  await Promise.all([
    access(new URL("../public/assets/fonts/geist-latin.woff2", import.meta.url)),
    access(new URL("../public/assets/fonts/geist-mono.woff2", import.meta.url)),
    access(new URL("../public/assets/fonts/inspiration.woff2", import.meta.url)),
    access(new URL("../public/assets/media/hero-tv.mp4", import.meta.url)),
    access(new URL("../public/assets/media/hero-screen.mp4", import.meta.url)),
    access(new URL("../public/assets/media/footer-tv.png", import.meta.url)),
    access(new URL("../public/assets/faizan-portrait.jpg", import.meta.url)),
    access(new URL("../public/assets/work/outpost-overview.png", import.meta.url)),
    access(
      new URL("../public/assets/work/tx-super-kids-teacher.png", import.meta.url),
    ),
    access(new URL("../public/og.png", import.meta.url)),
  ]);
});
