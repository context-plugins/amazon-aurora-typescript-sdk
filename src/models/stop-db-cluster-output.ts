import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stopDbClusterResultSchema, type StopDbClusterResult } from "./stop-db-cluster-result.js";

export type StopDbClusterOutput = {
  stopDbClusterResult?: StopDbClusterResult;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stopDbClusterOutputSchema: Schema<StopDbClusterOutput> = s.object<StopDbClusterOutput>(
  {
    stopDbClusterResult: s.optional(s.lazy(() => stopDbClusterResultSchema)),
    _keysMap: {
      stopDbClusterResult: "StopDBClusterResult",
    },
  },
  { additionalProperties: s.json() },
);
