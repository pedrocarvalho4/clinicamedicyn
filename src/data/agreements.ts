import medisLogo from "../assets/agreements/medis.png";
import cgdLogo from "../assets/agreements/cgd.png";
import edpLogo from "../assets/agreements/edp-savida.png";

export type Agreement = {
  id: string;
  name: string;
  logo: string;
  logoClassName: string;
  specialties: string[];
  subPlans?: string[];
};

export const AGREEMENTS: Agreement[] = [
  {
    id: "medis",
    name: "Médis",
    logo: medisLogo,
    logoClassName: "h-full w-32 object-cover",
    specialties: ["Medicina Dentária"],
    subPlans: ["Médis", "Médis CTT", "Médis MEO"],
  },
  {
    id: "cgd",
    name: "CGD",
    logo: cgdLogo,
    logoClassName: "h-12 w-auto",
    specialties: ["Medicina Dentária"],
  },
  {
    id: "edp",
    name: "EDP",
    logo: edpLogo,
    logoClassName: "h-full w-full rounded-lg bg-slate-800 object-contain px-4 py-2.5",
    specialties: ["Medicina Dentária"],
  },
];
