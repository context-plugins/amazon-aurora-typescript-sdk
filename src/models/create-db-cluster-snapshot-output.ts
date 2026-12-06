import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  createDbClusterSnapshotResultSchema,
  type CreateDbClusterSnapshotResult,
} from "./create-db-cluster-snapshot-result.js";

export type CreateDbClusterSnapshotOutput = {
  createDbClusterSnapshotResult?: CreateDbClusterSnapshotResult;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createDbClusterSnapshotOutputSchema: Schema<CreateDbClusterSnapshotOutput> =
  s.object<CreateDbClusterSnapshotOutput>(
    {
      createDbClusterSnapshotResult: s.optional(s.lazy(() => createDbClusterSnapshotResultSchema)),
      _keysMap: {
        createDbClusterSnapshotResult: "CreateDBClusterSnapshotResult",
      },
    },
    { additionalProperties: s.json() },
  );
