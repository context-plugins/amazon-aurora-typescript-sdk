import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type DescribeDbClusterParameterGroupsInput = {
  dbClusterParameterGroupName?: string;
  filters?: Filter[];
  maxRecords?: number;
  marker?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeDbClusterParameterGroupsInputSchema: Schema<DescribeDbClusterParameterGroupsInput> =
  s.object<DescribeDbClusterParameterGroupsInput>(
    {
      dbClusterParameterGroupName: s.optional(s.string()),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      maxRecords: s.optional(s.int()),
      marker: s.optional(s.string()),
      _keysMap: {
        dbClusterParameterGroupName: "DBClusterParameterGroupName",
        filters: "Filters",
        maxRecords: "MaxRecords",
        marker: "Marker",
      },
    },
    { additionalProperties: s.json() },
  );
