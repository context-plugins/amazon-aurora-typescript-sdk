import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { createDbClusterResultSchema, type CreateDbClusterResult } from "./create-db-cluster-result.js";

export type CreateDbClusterOutput = {
  createDbClusterResult?: CreateDbClusterResult;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createDbClusterOutputSchema: Schema<CreateDbClusterOutput> = s.object<CreateDbClusterOutput>(
  {
    createDbClusterResult: s.optional(s.lazy(() => createDbClusterResultSchema)),
    _keysMap: {
      createDbClusterResult: "CreateDBClusterResult",
    },
  },
  { additionalProperties: s.json() },
);
