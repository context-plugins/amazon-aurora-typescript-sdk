import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteDbClusterSnapshotInput = {
  dbClusterSnapshotIdentifier: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteDbClusterSnapshotInputSchema: Schema<DeleteDbClusterSnapshotInput> =
  s.object<DeleteDbClusterSnapshotInput>(
    {
      dbClusterSnapshotIdentifier: s.string(),
      _keysMap: {
        dbClusterSnapshotIdentifier: "DBClusterSnapshotIdentifier",
      },
    },
    { additionalProperties: s.json() },
  );
