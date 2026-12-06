import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { createDbInstanceResultSchema, type CreateDbInstanceResult } from "./create-db-instance-result.js";

export type CreateDbInstanceOutput = {
  createDbInstanceResult?: CreateDbInstanceResult;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createDbInstanceOutputSchema: Schema<CreateDbInstanceOutput> = s.object<CreateDbInstanceOutput>(
  {
    createDbInstanceResult: s.optional(s.lazy(() => createDbInstanceResultSchema)),
    _keysMap: {
      createDbInstanceResult: "CreateDBInstanceResult",
    },
  },
  { additionalProperties: s.json() },
);
