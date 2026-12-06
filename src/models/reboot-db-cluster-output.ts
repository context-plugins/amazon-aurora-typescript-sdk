import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { rebootDbClusterResultSchema, type RebootDbClusterResult } from "./reboot-db-cluster-result.js";

export type RebootDbClusterOutput = {
  rebootDbClusterResult?: RebootDbClusterResult;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rebootDbClusterOutputSchema: Schema<RebootDbClusterOutput> = s.object<RebootDbClusterOutput>(
  {
    rebootDbClusterResult: s.optional(s.lazy(() => rebootDbClusterResultSchema)),
    _keysMap: {
      rebootDbClusterResult: "RebootDBClusterResult",
    },
  },
  { additionalProperties: s.json() },
);
