import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  createGlobalClusterResultSchema,
  type CreateGlobalClusterResult,
} from "./create-global-cluster-result.js";

export type CreateGlobalClusterOutput = {
  createGlobalClusterResult?: CreateGlobalClusterResult;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createGlobalClusterOutputSchema: Schema<CreateGlobalClusterOutput> =
  s.object<CreateGlobalClusterOutput>(
    {
      createGlobalClusterResult: s.optional(s.lazy(() => createGlobalClusterResultSchema)),
      _keysMap: {
        createGlobalClusterResult: "CreateGlobalClusterResult",
      },
    },
    { additionalProperties: s.json() },
  );
