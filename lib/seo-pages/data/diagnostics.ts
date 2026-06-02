import { DiagnosticSeoPage } from "../types";

import { diagnosticPages1 } from "./diagnostics-1";
import { diagnosticPages2 } from "./diagnostics-2";
import { diagnosticPages3 } from "./diagnostics-3";
import { diagnosticPages4 } from "./diagnostics-4";

export const diagnosticPages: DiagnosticSeoPage[] = [
  ...diagnosticPages1,
  ...diagnosticPages2,
  ...diagnosticPages3,
  ...diagnosticPages4
];
