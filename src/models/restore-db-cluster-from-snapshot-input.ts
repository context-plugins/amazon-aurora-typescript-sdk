import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type RestoreDbClusterFromSnapshotInput = {
  dbClusterIdentifier: string;
  snapshotIdentifier: string;
  engine: string;
  engineVersion?: string;
  dbSubnetGroupName?: string;
  vpcSecurityGroupIds?: string[];
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const restoreDbClusterFromSnapshotInputSchema: Schema<RestoreDbClusterFromSnapshotInput> =
  s.object<RestoreDbClusterFromSnapshotInput>(
    {
      dbClusterIdentifier: s.string(),
      snapshotIdentifier: s.string(),
      engine: s.string(),
      engineVersion: s.optional(s.string()),
      dbSubnetGroupName: s.optional(s.string()),
      vpcSecurityGroupIds: s.optional(s.array(s.string())),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      _keysMap: {
        dbClusterIdentifier: "DBClusterIdentifier",
        snapshotIdentifier: "SnapshotIdentifier",
        engine: "Engine",
        engineVersion: "EngineVersion",
        dbSubnetGroupName: "DBSubnetGroupName",
        vpcSecurityGroupIds: "VpcSecurityGroupIds",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
