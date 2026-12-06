import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type DescribeDbClusterSnapshotsInput = {
  dbClusterIdentifier?: string;
  dbClusterSnapshotIdentifier?: string;
  snapshotType?: string;
  filters?: Filter[];
  maxRecords?: number;
  marker?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeDbClusterSnapshotsInputSchema: Schema<DescribeDbClusterSnapshotsInput> =
  s.object<DescribeDbClusterSnapshotsInput>(
    {
      dbClusterIdentifier: s.optional(s.string()),
      dbClusterSnapshotIdentifier: s.optional(s.string()),
      snapshotType: s.optional(s.string()),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      maxRecords: s.optional(s.int()),
      marker: s.optional(s.string()),
      _keysMap: {
        dbClusterIdentifier: "DBClusterIdentifier",
        dbClusterSnapshotIdentifier: "DBClusterSnapshotIdentifier",
        snapshotType: "SnapshotType",
        filters: "Filters",
        maxRecords: "MaxRecords",
        marker: "Marker",
      },
    },
    { additionalProperties: s.json() },
  );
