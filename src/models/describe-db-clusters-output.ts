import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  describeDbClustersResultSchema,
  type DescribeDbClustersResult,
} from "./describe-db-clusters-result.js";

export type DescribeDbClustersOutput = {
  describeDbClustersResult?: DescribeDbClustersResult;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeDbClustersOutputSchema: Schema<DescribeDbClustersOutput> =
  s.object<DescribeDbClustersOutput>(
    {
      describeDbClustersResult: s.optional(s.lazy(() => describeDbClustersResultSchema)),
      _keysMap: {
        describeDbClustersResult: "DescribeDBClustersResult",
      },
    },
    { additionalProperties: s.json() },
  );
