import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dbInstanceSchema, type DbInstance } from "./db-instance.js";

export type DeleteDbInstanceResult = {
  dbInstance?: DbInstance;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteDbInstanceResultSchema: Schema<DeleteDbInstanceResult> = s.object<DeleteDbInstanceResult>(
  {
    dbInstance: s.optional(s.lazy(() => dbInstanceSchema)),
    _keysMap: {
      dbInstance: "DBInstance",
    },
  },
  { additionalProperties: s.json() },
);
