import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  deleteDbClusterSnapshotResultSchema,
  type DeleteDbClusterSnapshotResult,
} from "./delete-db-cluster-snapshot-result.js";

export type DeleteDbClusterSnapshotOutput = {
  deleteDbClusterSnapshotResult?: DeleteDbClusterSnapshotResult;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteDbClusterSnapshotOutputSchema: Schema<DeleteDbClusterSnapshotOutput> =
  s.object<DeleteDbClusterSnapshotOutput>(
    {
      deleteDbClusterSnapshotResult: s.optional(s.lazy(() => deleteDbClusterSnapshotResultSchema)),
      _keysMap: {
        deleteDbClusterSnapshotResult: "DeleteDBClusterSnapshotResult",
      },
    },
    { additionalProperties: s.json() },
  );
