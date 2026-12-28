import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import App from "./App";

export { pages, origin, brand } from "./data/seo";
export { CLINICS } from "./data/clinics";
export { DOCTORS } from "./data/doctors";
export { SPECIALTIES } from "./data/specialties";
export { formatDate } from "./data/news";

export function render(path: string) {
  return renderToString(<StaticRouter location={path}><App /></StaticRouter>);
}
