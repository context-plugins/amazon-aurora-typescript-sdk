import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { globalClusterSchema, type GlobalCluster } from "./global-cluster.js";

export type DescribeGlobalClustersResult = {
  globalClusters?: GlobalCluster[];
  marker?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeGlobalClustersResultSchema: Schema<DescribeGlobalClustersResult> =
  s.object<DescribeGlobalClustersResult>(
    {
      globalClusters: s.optional(s.array(s.lazy(() => globalClusterSchema))),
      marker: s.optional(s.string()),
      _keysMap: {
        globalClusters: "GlobalClusters",
        marker: "Marker",
      },
    },
    { additionalProperties: s.json() },
  );
