import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { pages, origin, render, DOCTORS, SPECIALTIES, CLINICS, formatDate } from "../../node_modules/.medicyn-ssr/render.js";
import { eventsOn } from "./calendar.mjs";

const read = file => readFileSync("dist/" + file, "utf8");
const urls = pages.map(([path]) => origin + path).sort();

test("Sitemap e llms.txt têm exatamente as páginas públicas", () => {
  assert.equal(new Set(urls).size, urls.length);
  assert.deepEqual([...read("sitemap.xml").matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1]).sort(), urls);
  assert.deepEqual([...read("llms.txt").matchAll(/\]\((.*?)\)/g)].map(m => m[1]).sort(), urls);
});

test("HTML inicial com conteúdo, canónicos, ligações e imagens válidos", () => {
  for (const [path, title] of pages) {
    const html = read(path === "/" ? "index.html" : "seo" + path.replace(/\/$/, "") + ".html");
    assert.match(html, /<main>.*<h1[^>]*>.+?<\/h1>/s);
    assert.ok(html.includes("<title>" + title + "</title>"));
    assert.ok(html.includes('rel="canonical" href="' + origin + path + '"'));
    for (const [, ref] of html.matchAll(/(?:src|href)="(\/[^"]*)"/g)) {
      const url = new URL(ref, origin);
      assert.ok(urls.includes(origin + url.pathname) || existsSync("dist" + url.pathname), ref);
    }
  }
  assert.match(read("404.html"), /content="noindex"/);
});

test("Cada área da página inicial mostra os profissionais certos", () => {
  const links = [...read("index.html").matchAll(/href="(\/especialidades\?area=([^"]+))"/g)];
  assert.deepEqual(links.map(m => m[2]).sort(), SPECIALTIES.map(s => s.id).sort());
  for (const [, link, area] of links) {
    const doctors = DOCTORS.filter(d => d.specialties.includes(area));
    assert.ok(doctors.length, area);
    const html = render(link);
    assert.equal((html.match(/<h2/g) ?? []).length, 1);
    assert.deepEqual([...html.matchAll(/href="\/medicos\/([^"]+)"/g)].map(m => m[1]), doctors.map(d => d.id));
  }
  assert.equal(render("/especialidades?area=dentaria"), render("/especialidades?area=medicina-dentaria"));
  assert.equal(render("/especialidades?area=inexistente"), render("/especialidades"));
});

test("Perfis únicos com contactos das respetivas unidades", () => {
  assert.equal(new Set(DOCTORS.map(d => d.id)).size, DOCTORS.length);
  for (const d of DOCTORS) {
    const html = read("seo/medicos/" + d.id + ".html");
    assert.ok(d.clinics.length && d.specialties.length);
    for (const id of d.clinics) {
      const clinic = CLINICS.find(c => c.id === id);
      assert.ok(html.includes("https://wa.me/351" + clinic.whatsapp));
      assert.ok(html.includes("tel:" + clinic.phone));
    }
  }
});

test("Datas civis mantêm o dia em fusos a oeste de Portugal", () => {
  const tz = process.env.TZ;
  try {
    process.env.TZ = "America/New_York";
    assert.match(formatDate("2026-12-01"), /^01 de dezembro de 2026$/);
  } finally {
    if (tz === undefined) delete process.env.TZ;
    else process.env.TZ = tz;
  }
});

test("Calendário editorial com datas anuais, campanhas e ano específico", () => {
  const events = [{ month: 4, day: 7 }, { year: 2026, month: 2, day: 1, duration_days: 28 }];
  assert.deepEqual(eventsOn(events, {year:2027,month:4,day:7}), [events[0]]);
  assert.deepEqual(eventsOn(events, {year:2026,month:2,day:28}), [events[1]]);
  assert.deepEqual(eventsOn(events, {year:2027,month:2,day:1}), []);
});
