import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  createDbClusterParameterGroupResultSchema,
  type CreateDbClusterParameterGroupResult,
} from "./create-db-cluster-parameter-group-result.js";

export type CreateDbClusterParameterGroupOutput = {
  createDbClusterParameterGroupResult?: CreateDbClusterParameterGroupResult;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createDbClusterParameterGroupOutputSchema: Schema<CreateDbClusterParameterGroupOutput> =
  s.object<CreateDbClusterParameterGroupOutput>(
    {
      createDbClusterParameterGroupResult: s.optional(
        s.lazy(() => createDbClusterParameterGroupResultSchema),
      ),
      _keysMap: {
        createDbClusterParameterGroupResult: "CreateDBClusterParameterGroupResult",
      },
    },
    { additionalProperties: s.json() },
  );
