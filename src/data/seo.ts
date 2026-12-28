import { DOCTORS } from "./doctors";

export const origin = "https://www.clinicamedicyn.pt";
export const brand = "Clínica Medicyn";
export const pages: [string, string, string][] = [
  ["/", "Clínica Medicyn | Medicina Dentária no Porto e na Póvoa de Varzim", "Medicina Dentária no Porto e na Póvoa de Varzim. Na unidade do Porto, consulte também Endocrinologia, Psiquiatria e Podologia."],
  ["/clinicas/", "Clínicas no Porto e na Póvoa de Varzim | Clínica Medicyn", "Consulte as moradas, os contactos e as especialidades das unidades da Clínica Medicyn no Porto e na Póvoa de Varzim."],
  ["/medicos", "Equipa Médica | Clínica Medicyn", "Conheça os profissionais da Clínica Medicyn e consulte as especialidades e as unidades onde cada profissional atende."],
  ["/especialidades", "Especialidades | Clínica Medicyn", "Conheça as áreas de Medicina Dentária, Endocrinologia, Psiquiatria e Podologia da Clínica Medicyn."],
  ["/acordos", "Acordos e Seguros | Clínica Medicyn", "Consulte os acordos e seguros da Clínica Medicyn."],
  ["/noticias", "Notícias | Clínica Medicyn", "Acompanhe as notícias, campanhas e participações científicas da Clínica Medicyn."],
];

for (const doctor of DOCTORS) {
  const { id, title, name, role, clinics } = doctor;
  if (!/^[a-z0-9-]+$/.test(id)) throw new Error(`Perfil médico com ID inválido: ${id}`);
  const location = clinics.map((clinic) => clinic === "porto" ? "Porto" : "Póvoa de Varzim").join(" e ");
  pages.push([`/medicos/${id}`, `${title} ${name} | ${brand}`, `${title} ${name} — ${role}. Consulte o perfil e os contactos da Clínica Medicyn. Atendimento: ${location}.`]);
}
