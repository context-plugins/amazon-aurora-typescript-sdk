import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  deleteGlobalClusterResultSchema,
  type DeleteGlobalClusterResult,
} from "./delete-global-cluster-result.js";

export type DeleteGlobalClusterOutput = {
  deleteGlobalClusterResult?: DeleteGlobalClusterResult;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteGlobalClusterOutputSchema: Schema<DeleteGlobalClusterOutput> =
  s.object<DeleteGlobalClusterOutput>(
    {
      deleteGlobalClusterResult: s.optional(s.lazy(() => deleteGlobalClusterResultSchema)),
      _keysMap: {
        deleteGlobalClusterResult: "DeleteGlobalClusterResult",
      },
    },
    { additionalProperties: s.json() },
  );
