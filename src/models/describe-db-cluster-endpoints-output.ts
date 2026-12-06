import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  describeDbClusterEndpointsResultSchema,
  type DescribeDbClusterEndpointsResult,
} from "./describe-db-cluster-endpoints-result.js";

export type DescribeDbClusterEndpointsOutput = {
  describeDbClusterEndpointsResult?: DescribeDbClusterEndpointsResult;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeDbClusterEndpointsOutputSchema: Schema<DescribeDbClusterEndpointsOutput> =
  s.object<DescribeDbClusterEndpointsOutput>(
    {
      describeDbClusterEndpointsResult: s.optional(s.lazy(() => describeDbClusterEndpointsResultSchema)),
      _keysMap: {
        describeDbClusterEndpointsResult: "DescribeDBClusterEndpointsResult",
      },
    },
    { additionalProperties: s.json() },
  );
