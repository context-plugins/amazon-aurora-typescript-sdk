import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteDbInstanceInput = {
  dbInstanceIdentifier: string;
  skipFinalSnapshot?: boolean;
  finalDbSnapshotIdentifier?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteDbInstanceInputSchema: Schema<DeleteDbInstanceInput> = s.object<DeleteDbInstanceInput>(
  {
    dbInstanceIdentifier: s.string(),
    skipFinalSnapshot: s.optional(s.boolean()),
    finalDbSnapshotIdentifier: s.optional(s.string()),
    _keysMap: {
      dbInstanceIdentifier: "DBInstanceIdentifier",
      skipFinalSnapshot: "SkipFinalSnapshot",
      finalDbSnapshotIdentifier: "FinalDBSnapshotIdentifier",
    },
  },
  { additionalProperties: s.json() },
);
