import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { pages, origin, brand, CLINICS, render } from "../../node_modules/.medicyn-ssr/render.js";

const units = CLINICS.map(c =>
  `- ${c.city} — ${c.address}. ${c.specialties.join(", ")}. Tel. +351 ${c.phone} · WhatsApp +351 ${c.whatsapp} · ${c.email}`
);
const links = pages.map(([path, title, description]) =>
  `- [${title.split(" | ")[0]}](${origin}${path}): ${description}`
);
await writeFile("dist/llms.txt", [
  `# ${brand}`, "",
  "> Clínica de saúde em Portugal com unidades no Porto e na Póvoa de Varzim.", "",
  "Para marcações e confirmação da cobertura de acordos, contacte a unidade pretendida.", "",
  ...units, "",
  "## Páginas da clínica", "", ...links, "",
].join("\n"));

const template = await readFile("dist/index.html", "utf8");
const escapes = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" };
const escapeMarkup = (value) => value.replace(/[&<>"]/g, (character) => escapes[character]);

function renderHead(title, description, canonical) {
  const path = canonical ? new URL(canonical).pathname : "/404.html";
  return template
    .replace('<div id="root"></div>', () => `<div id="root" data-route="${path}">${render(path)}</div>`)
    .replace(/<title>[^<]*<\/title>/, () => `<title>${escapeMarkup(title)}</title>`)
    .replace(/<meta\s+name="description"\s+content="[^"]*"\s*\/?>/, () => `<meta name="description" content="${escapeMarkup(description)}" />`)
    .replace("</head>", () => canonical
      ? `  <link rel="canonical" href="${escapeMarkup(canonical)}" />\n  </head>`
      : '  <meta name="robots" content="noindex" />\n  </head>');
}

await mkdir("dist/seo/medicos", { recursive: true });
for (const [path, title, description] of pages) {
  const output = path === "/" ? "dist/index.html" : join("dist/seo", `${path.slice(1).replace(/\/$/, "")}.html`);
  await writeFile(output, renderHead(title, description, `${origin}${path}`));
}
await writeFile("dist/404.html", renderHead(`Página não encontrada | ${brand}`, "A página solicitada não foi encontrada."));

const sitemapEntries = pages.map(([path]) => `  <url><loc>${escapeMarkup(`${origin}${path}`)}</loc></url>`);
await writeFile("dist/sitemap.xml", [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...sitemapEntries,
  "</urlset>",
  "",
].join("\n"));
await writeFile("dist/robots.txt", `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`);
console.log(`SEO: ${pages.length} páginas no sitemap.`);
