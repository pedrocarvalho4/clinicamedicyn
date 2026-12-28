import type { SpecialtyId } from "./doctors";

export type Specialty = {
  id: SpecialtyId;
  name: string;
  description: string;
};

export const SPECIALTIES: Specialty[] = [
  {
    id: "medicina-dentaria",
    name: "Medicina Dentária",
    description:
      "Consultas, diagnóstico, prevenção e tratamentos de saúde oral com acompanhamento personalizado.",
  },
  {
    id: "endocrinologia",
    name: "Endocrinologia",
    description:
      "Avaliação e acompanhamento de alterações hormonais, metabólicas e doenças endócrinas.",
  },
  {
    id: "psiquiatria",
    name: "Psiquiatria",
    description:
      "Acompanhamento especializado na área da saúde mental e avaliação psiquiátrica.",
  },
  {
    id: "podologia",
    name: "Podologia",
    description:
      "Cuidados especializados na prevenção, avaliação e tratamento do pé.",
  },
];
