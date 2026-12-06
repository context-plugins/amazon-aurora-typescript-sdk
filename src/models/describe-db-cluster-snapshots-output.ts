import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  describeDbClusterSnapshotsResultSchema,
  type DescribeDbClusterSnapshotsResult,
} from "./describe-db-cluster-snapshots-result.js";

export type DescribeDbClusterSnapshotsOutput = {
  describeDbClusterSnapshotsResult?: DescribeDbClusterSnapshotsResult;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeDbClusterSnapshotsOutputSchema: Schema<DescribeDbClusterSnapshotsOutput> =
  s.object<DescribeDbClusterSnapshotsOutput>(
    {
      describeDbClusterSnapshotsResult: s.optional(s.lazy(() => describeDbClusterSnapshotsResultSchema)),
      _keysMap: {
        describeDbClusterSnapshotsResult: "DescribeDBClusterSnapshotsResult",
      },
    },
    { additionalProperties: s.json() },
  );
