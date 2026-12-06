import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dbClusterSchema, type DbCluster } from "./db-cluster.js";

export type StopDbClusterResult = {
  dbCluster?: DbCluster;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stopDbClusterResultSchema: Schema<StopDbClusterResult> = s.object<StopDbClusterResult>(
  {
    dbCluster: s.optional(s.lazy(() => dbClusterSchema)),
    _keysMap: {
      dbCluster: "DBCluster",
    },
  },
  { additionalProperties: s.json() },
);
