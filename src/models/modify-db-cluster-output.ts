import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { modifyDbClusterResultSchema, type ModifyDbClusterResult } from "./modify-db-cluster-result.js";

export type ModifyDbClusterOutput = {
  modifyDbClusterResult?: ModifyDbClusterResult;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modifyDbClusterOutputSchema: Schema<ModifyDbClusterOutput> = s.object<ModifyDbClusterOutput>(
  {
    modifyDbClusterResult: s.optional(s.lazy(() => modifyDbClusterResultSchema)),
    _keysMap: {
      modifyDbClusterResult: "ModifyDBClusterResult",
    },
  },
  { additionalProperties: s.json() },
);
