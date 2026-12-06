import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DbClusterParameterGroup = {
  dbClusterParameterGroupName?: string;
  dbParameterGroupFamily?: string;
  description?: string;
  dbClusterParameterGroupArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dbClusterParameterGroupSchema: Schema<DbClusterParameterGroup> =
  s.object<DbClusterParameterGroup>(
    {
      dbClusterParameterGroupName: s.optional(s.string()),
      dbParameterGroupFamily: s.optional(s.string()),
      description: s.optional(s.string()),
      dbClusterParameterGroupArn: s.optional(s.string()),
      _keysMap: {
        dbClusterParameterGroupName: "DBClusterParameterGroupName",
        dbParameterGroupFamily: "DBParameterGroupFamily",
        description: "Description",
        dbClusterParameterGroupArn: "DBClusterParameterGroupArn",
      },
    },
    { additionalProperties: s.json() },
  );
