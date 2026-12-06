import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  restoreDbClusterFromSnapshotResultSchema,
  type RestoreDbClusterFromSnapshotResult,
} from "./restore-db-cluster-from-snapshot-result.js";

export type RestoreDbClusterFromSnapshotOutput = {
  restoreDbClusterFromSnapshotResult?: RestoreDbClusterFromSnapshotResult;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const restoreDbClusterFromSnapshotOutputSchema: Schema<RestoreDbClusterFromSnapshotOutput> =
  s.object<RestoreDbClusterFromSnapshotOutput>(
    {
      restoreDbClusterFromSnapshotResult: s.optional(s.lazy(() => restoreDbClusterFromSnapshotResultSchema)),
      _keysMap: {
        restoreDbClusterFromSnapshotResult: "RestoreDBClusterFromSnapshotResult",
      },
    },
    { additionalProperties: s.json() },
  );
