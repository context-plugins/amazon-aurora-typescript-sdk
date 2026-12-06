import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dbClusterParameterGroupSchema, type DbClusterParameterGroup } from "./db-cluster-parameter-group.js";

export type DescribeDbClusterParameterGroupsResult = {
  dbClusterParameterGroups?: DbClusterParameterGroup[];
  marker?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeDbClusterParameterGroupsResultSchema: Schema<DescribeDbClusterParameterGroupsResult> =
  s.object<DescribeDbClusterParameterGroupsResult>(
    {
      dbClusterParameterGroups: s.optional(s.array(s.lazy(() => dbClusterParameterGroupSchema))),
      marker: s.optional(s.string()),
      _keysMap: {
        dbClusterParameterGroups: "DBClusterParameterGroups",
        marker: "Marker",
      },
    },
    { additionalProperties: s.json() },
  );
