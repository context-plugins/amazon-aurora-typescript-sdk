import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type CreateDbClusterParameterGroupInput = {
  dbClusterParameterGroupName: string;
  dbParameterGroupFamily: string;
  description: string;
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createDbClusterParameterGroupInputSchema: Schema<CreateDbClusterParameterGroupInput> =
  s.object<CreateDbClusterParameterGroupInput>(
    {
      dbClusterParameterGroupName: s.string(),
      dbParameterGroupFamily: s.string(),
      description: s.string(),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      _keysMap: {
        dbClusterParameterGroupName: "DBClusterParameterGroupName",
        dbParameterGroupFamily: "DBParameterGroupFamily",
        description: "Description",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
