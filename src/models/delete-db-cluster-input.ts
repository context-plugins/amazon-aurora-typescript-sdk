import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteDbClusterInput = {
  dbClusterIdentifier: string;
  skipFinalSnapshot?: boolean;
  finalDbSnapshotIdentifier?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteDbClusterInputSchema: Schema<DeleteDbClusterInput> = s.object<DeleteDbClusterInput>(
  {
    dbClusterIdentifier: s.string(),
    skipFinalSnapshot: s.optional(s.boolean()),
    finalDbSnapshotIdentifier: s.optional(s.string()),
    _keysMap: {
      dbClusterIdentifier: "DBClusterIdentifier",
      skipFinalSnapshot: "SkipFinalSnapshot",
      finalDbSnapshotIdentifier: "FinalDBSnapshotIdentifier",
    },
  },
  { additionalProperties: s.json() },
);
