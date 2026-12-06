import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dbClusterEndpointSchema, type DbClusterEndpoint } from "./db-cluster-endpoint.js";

export type DescribeDbClusterEndpointsResult = {
  dbClusterEndpoints?: DbClusterEndpoint[];
  marker?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeDbClusterEndpointsResultSchema: Schema<DescribeDbClusterEndpointsResult> =
  s.object<DescribeDbClusterEndpointsResult>(
    {
      dbClusterEndpoints: s.optional(s.array(s.lazy(() => dbClusterEndpointSchema))),
      marker: s.optional(s.string()),
      _keysMap: {
        dbClusterEndpoints: "DBClusterEndpoints",
        marker: "Marker",
      },
    },
    { additionalProperties: s.json() },
  );
