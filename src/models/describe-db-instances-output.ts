import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  describeDbInstancesResultSchema,
  type DescribeDbInstancesResult,
} from "./describe-db-instances-result.js";

export type DescribeDbInstancesOutput = {
  describeDbInstancesResult?: DescribeDbInstancesResult;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeDbInstancesOutputSchema: Schema<DescribeDbInstancesOutput> =
  s.object<DescribeDbInstancesOutput>(
    {
      describeDbInstancesResult: s.optional(s.lazy(() => describeDbInstancesResultSchema)),
      _keysMap: {
        describeDbInstancesResult: "DescribeDBInstancesResult",
      },
    },
    { additionalProperties: s.json() },
  );
