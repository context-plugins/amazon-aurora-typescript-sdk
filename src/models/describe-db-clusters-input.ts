import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type DescribeDbClustersInput = {
  dbClusterIdentifier?: string;
  filters?: Filter[];
  maxRecords?: number;
  marker?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeDbClustersInputSchema: Schema<DescribeDbClustersInput> =
  s.object<DescribeDbClustersInput>(
    {
      dbClusterIdentifier: s.optional(s.string()),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      maxRecords: s.optional(s.int()),
      marker: s.optional(s.string()),
      _keysMap: {
        dbClusterIdentifier: "DBClusterIdentifier",
        filters: "Filters",
        maxRecords: "MaxRecords",
        marker: "Marker",
      },
    },
    { additionalProperties: s.json() },
  );
