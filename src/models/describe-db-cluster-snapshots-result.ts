import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dbClusterSnapshotSchema, type DbClusterSnapshot } from "./db-cluster-snapshot.js";

export type DescribeDbClusterSnapshotsResult = {
  dbClusterSnapshots?: DbClusterSnapshot[];
  marker?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeDbClusterSnapshotsResultSchema: Schema<DescribeDbClusterSnapshotsResult> =
  s.object<DescribeDbClusterSnapshotsResult>(
    {
      dbClusterSnapshots: s.optional(s.array(s.lazy(() => dbClusterSnapshotSchema))),
      marker: s.optional(s.string()),
      _keysMap: {
        dbClusterSnapshots: "DBClusterSnapshots",
        marker: "Marker",
      },
    },
    { additionalProperties: s.json() },
  );
