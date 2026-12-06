import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StartDbClusterInput = {
  dbClusterIdentifier: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startDbClusterInputSchema: Schema<StartDbClusterInput> = s.object<StartDbClusterInput>(
  {
    dbClusterIdentifier: s.string(),
    _keysMap: {
      dbClusterIdentifier: "DBClusterIdentifier",
    },
  },
  { additionalProperties: s.json() },
);
