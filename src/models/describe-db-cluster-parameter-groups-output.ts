import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  describeDbClusterParameterGroupsResultSchema,
  type DescribeDbClusterParameterGroupsResult,
} from "./describe-db-cluster-parameter-groups-result.js";

export type DescribeDbClusterParameterGroupsOutput = {
  describeDbClusterParameterGroupsResult?: DescribeDbClusterParameterGroupsResult;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeDbClusterParameterGroupsOutputSchema: Schema<DescribeDbClusterParameterGroupsOutput> =
  s.object<DescribeDbClusterParameterGroupsOutput>(
    {
      describeDbClusterParameterGroupsResult: s.optional(
        s.lazy(() => describeDbClusterParameterGroupsResultSchema),
      ),
      _keysMap: {
        describeDbClusterParameterGroupsResult: "DescribeDBClusterParameterGroupsResult",
      },
    },
    { additionalProperties: s.json() },
  );
