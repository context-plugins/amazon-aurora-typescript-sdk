import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dbClusterSchema, type DbCluster } from "./db-cluster.js";

export type DescribeDbClustersResult = {
  dbClusters?: DbCluster[];
  marker?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeDbClustersResultSchema: Schema<DescribeDbClustersResult> =
  s.object<DescribeDbClustersResult>(
    {
      dbClusters: s.optional(s.array(s.lazy(() => dbClusterSchema))),
      marker: s.optional(s.string()),
      _keysMap: {
        dbClusters: "DBClusters",
        marker: "Marker",
      },
    },
    { additionalProperties: s.json() },
  );
