import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { deleteDbClusterResultSchema, type DeleteDbClusterResult } from "./delete-db-cluster-result.js";

export type DeleteDbClusterOutput = {
  deleteDbClusterResult?: DeleteDbClusterResult;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteDbClusterOutputSchema: Schema<DeleteDbClusterOutput> = s.object<DeleteDbClusterOutput>(
  {
    deleteDbClusterResult: s.optional(s.lazy(() => deleteDbClusterResultSchema)),
    _keysMap: {
      deleteDbClusterResult: "DeleteDBClusterResult",
    },
  },
  { additionalProperties: s.json() },
);
