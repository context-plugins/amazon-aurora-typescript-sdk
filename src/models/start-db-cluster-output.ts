import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { startDbClusterResultSchema, type StartDbClusterResult } from "./start-db-cluster-result.js";

export type StartDbClusterOutput = {
  startDbClusterResult?: StartDbClusterResult;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startDbClusterOutputSchema: Schema<StartDbClusterOutput> = s.object<StartDbClusterOutput>(
  {
    startDbClusterResult: s.optional(s.lazy(() => startDbClusterResultSchema)),
    _keysMap: {
      startDbClusterResult: "StartDBClusterResult",
    },
  },
  { additionalProperties: s.json() },
);
