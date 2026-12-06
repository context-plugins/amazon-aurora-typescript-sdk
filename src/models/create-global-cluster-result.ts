import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { globalClusterSchema, type GlobalCluster } from "./global-cluster.js";

export type CreateGlobalClusterResult = {
  globalCluster?: GlobalCluster;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createGlobalClusterResultSchema: Schema<CreateGlobalClusterResult> =
  s.object<CreateGlobalClusterResult>(
    {
      globalCluster: s.optional(s.lazy(() => globalClusterSchema)),
      _keysMap: {
        globalCluster: "GlobalCluster",
      },
    },
    { additionalProperties: s.json() },
  );
