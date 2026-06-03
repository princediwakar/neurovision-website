import { InfoSeoPage } from "../../types";

import infoPages1 from "./info-1.json";
import infoPages2 from "./info-2.json";
import infoPages3 from "./info-3.json";

export const infoPages: InfoSeoPage[] = [
  ...(infoPages1 as InfoSeoPage[]),
  ...(infoPages2 as InfoSeoPage[]),
  ...(infoPages3 as InfoSeoPage[])
];
