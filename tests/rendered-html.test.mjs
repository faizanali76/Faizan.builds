import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("http://localhost/", {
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

test("server-renders Faizan's complete portfolio shell", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<title>Faizan — Software Engineer<\/title>/i);
  assert.match(html, /aria-label="Faizan"/);
  assert.match(html, /BASED IN LAHORE \/\/ WORKING GLOBALLY/);
  assert.match(html, /FULL-STACK PLATFORM/);
  assert.match(html, /I CARE ABOUT BUILDING PRODUCTS/);
  assert.match(html, /PRODUCT ENGINEERING/);
  assert.match(html, /GOOD COLLABORATION/i);
  assert.match(html, /CLIENT PROOF/);
  assert.match(html, /<section id="hero"/);
  assert.match(html, /<section id="work"/);
  assert.match(html, /<section id="services"/);
  assert.match(html, /<section id="about"/);
  assert.match(html, /<section id="contact"/);
});

test("ships production metadata, motion hooks, and bespoke assets", async () => {
  const [page, layout, css, packageJson] = await Promise.all([
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/globals.css", import.meta.url), "utf8"),
    readFile(new URL("../package.json", import.meta.url), "utf8"),
  ]);

  assert.match(page, /from "gsap"/);
  assert.match(page, /from "lenis"/);
  assert.match(page, /ScrollTrigger/);
  assert.match(page, /sessionStorage/);
  assert.match(page, /prefers-reduced-motion/);
  assert.match(page, /Asia\/Karachi/);
  assert.match(layout, /Faizan — Software Engineer/);
  assert.match(layout, /x-forwarded-host/);
  assert.match(layout, /\/og\.png/);
  assert.match(css, /position:\s*sticky/);
  assert.match(css, /mix-blend-mode:\s*difference/);
  assert.match(css, /prefers-reduced-motion:\s*reduce/);
  assert.match(packageJson, /"gsap": "3\.13\.0"/);
  assert.match(packageJson, /"lenis": "1\.3\.17"/);
  assert.doesNotMatch(page + layout + packageJson, /codex-preview|SkeletonPreview|react-loading-skeleton/);

  await Promise.all([
    access(new URL("../public/assets/faizan.webp", import.meta.url)),
    access(new URL("../public/assets/tv-hero.webp", import.meta.url)),
    access(new URL("../public/assets/tv-preloader.webp", import.meta.url)),
    access(new URL("../public/assets/tv-footer.webp", import.meta.url)),
    access(new URL("../public/og.png", import.meta.url)),
  ]);
});
