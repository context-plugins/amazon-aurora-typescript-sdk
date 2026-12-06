import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type CreateDbClusterSnapshotInput = {
  dbClusterSnapshotIdentifier: string;
  dbClusterIdentifier: string;
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createDbClusterSnapshotInputSchema: Schema<CreateDbClusterSnapshotInput> =
  s.object<CreateDbClusterSnapshotInput>(
    {
      dbClusterSnapshotIdentifier: s.string(),
      dbClusterIdentifier: s.string(),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      _keysMap: {
        dbClusterSnapshotIdentifier: "DBClusterSnapshotIdentifier",
        dbClusterIdentifier: "DBClusterIdentifier",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
