import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StopDbClusterInput = {
  dbClusterIdentifier: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stopDbClusterInputSchema: Schema<StopDbClusterInput> = s.object<StopDbClusterInput>(
  {
    dbClusterIdentifier: s.string(),
    _keysMap: {
      dbClusterIdentifier: "DBClusterIdentifier",
    },
  },
  { additionalProperties: s.json() },
);
