import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  describeGlobalClustersResultSchema,
  type DescribeGlobalClustersResult,
} from "./describe-global-clusters-result.js";

export type DescribeGlobalClustersOutput = {
  describeGlobalClustersResult?: DescribeGlobalClustersResult;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeGlobalClustersOutputSchema: Schema<DescribeGlobalClustersOutput> =
  s.object<DescribeGlobalClustersOutput>(
    {
      describeGlobalClustersResult: s.optional(s.lazy(() => describeGlobalClustersResultSchema)),
      _keysMap: {
        describeGlobalClustersResult: "DescribeGlobalClustersResult",
      },
    },
    { additionalProperties: s.json() },
  );
