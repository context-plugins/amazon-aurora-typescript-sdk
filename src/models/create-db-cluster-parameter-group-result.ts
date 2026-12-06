import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dbClusterParameterGroupSchema, type DbClusterParameterGroup } from "./db-cluster-parameter-group.js";

export type CreateDbClusterParameterGroupResult = {
  dbClusterParameterGroup?: DbClusterParameterGroup;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createDbClusterParameterGroupResultSchema: Schema<CreateDbClusterParameterGroupResult> =
  s.object<CreateDbClusterParameterGroupResult>(
    {
      dbClusterParameterGroup: s.optional(s.lazy(() => dbClusterParameterGroupSchema)),
      _keysMap: {
        dbClusterParameterGroup: "DBClusterParameterGroup",
      },
    },
    { additionalProperties: s.json() },
  );
