import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { createServer } from "vite";

const origin = "https://www.clinicamedicyn.pt";
const brand = "Clínica Medicyn";
const pages = [
  ["/", "Clínica Medicyn | Medicina Dentária no Porto e na Póvoa de Varzim", "Medicina Dentária no Porto e na Póvoa de Varzim. Na unidade do Porto, consulte também Endocrinologia, Psiquiatria e Podologia."],
  ["/clinicas/", "Clínicas no Porto e na Póvoa de Varzim | Clínica Medicyn", "Consulte as moradas, os contactos e as especialidades das unidades da Clínica Medicyn no Porto e na Póvoa de Varzim."],
  ["/medicos", "Equipa Médica | Clínica Medicyn", "Conheça os profissionais da Clínica Medicyn e consulte as especialidades e as unidades onde cada profissional atende."],
  ["/especialidades", "Especialidades | Clínica Medicyn", "Conheça as áreas de Medicina Dentária, Endocrinologia, Psiquiatria e Podologia da Clínica Medicyn."],
  ["/acordos", "Acordos e Seguros | Clínica Medicyn", "Consulte os acordos e seguros da Clínica Medicyn."],
  ["/noticias", "Notícias | Clínica Medicyn", "Acompanhe as notícias, campanhas e participações científicas da Clínica Medicyn."],
];

const vite = await createServer({ server: { middlewareMode: true, hmr: false }, appType: "custom" });
try {
  const { DOCTORS } = await vite.ssrLoadModule("/src/data/doctors.ts");
  for (const doctor of DOCTORS) {
    const { id, title, name, role, clinics } = doctor;
    if (!/^[a-z0-9-]+$/.test(id)) throw new Error(`Perfil médico com ID inválido: ${id}`);
    const location = clinics.map((clinic) => clinic === "porto" ? "Porto" : "Póvoa de Varzim").join(" e ");
    pages.push([`/medicos/${id}`, `${title} ${name} | ${brand}`, `${title} ${name} — ${role}. Consulte o perfil e os contactos da Clínica Medicyn. Atendimento: ${location}.`]);
  }
} finally {
  await vite.close();
}

const template = await readFile("dist/index.html", "utf8");
const escapes = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" };
const escapeMarkup = (value) => value.replace(/[&<>"]/g, (character) => escapes[character]);

function renderHead(title, description, canonical) {
  return template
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
