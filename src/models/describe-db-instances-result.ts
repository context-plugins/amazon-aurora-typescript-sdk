import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dbInstanceSchema, type DbInstance } from "./db-instance.js";

export type DescribeDbInstancesResult = {
  dbInstances?: DbInstance[];
  marker?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeDbInstancesResultSchema: Schema<DescribeDbInstancesResult> =
  s.object<DescribeDbInstancesResult>(
    {
      dbInstances: s.optional(s.array(s.lazy(() => dbInstanceSchema))),
      marker: s.optional(s.string()),
      _keysMap: {
        dbInstances: "DBInstances",
        marker: "Marker",
      },
    },
    { additionalProperties: s.json() },
  );
