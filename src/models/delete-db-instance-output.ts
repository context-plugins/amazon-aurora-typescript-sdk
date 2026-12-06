import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { deleteDbInstanceResultSchema, type DeleteDbInstanceResult } from "./delete-db-instance-result.js";

export type DeleteDbInstanceOutput = {
  deleteDbInstanceResult?: DeleteDbInstanceResult;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteDbInstanceOutputSchema: Schema<DeleteDbInstanceOutput> = s.object<DeleteDbInstanceOutput>(
  {
    deleteDbInstanceResult: s.optional(s.lazy(() => deleteDbInstanceResultSchema)),
    _keysMap: {
      deleteDbInstanceResult: "DeleteDBInstanceResult",
    },
  },
  { additionalProperties: s.json() },
);
