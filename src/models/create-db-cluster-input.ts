import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { engineSchema, type Engine } from "./engine.js";
import { tagSchema, type Tag } from "./tag.js";

export type CreateDbClusterInput = {
  dbClusterIdentifier: string;
  engine: Engine;
  engineVersion?: string;
  masterUsername?: string;
  masterUserPassword?: string;
  databaseName?: string;
  dbSubnetGroupName?: string;
  vpcSecurityGroupIds?: string[];
  backupRetentionPeriod?: number;
  dbClusterParameterGroupName?: string;
  storageEncrypted?: boolean;
  kmsKeyId?: string;
  tags?: Tag[];
  deletionProtection?: boolean;
  enableCloudwatchLogsExports?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createDbClusterInputSchema: Schema<CreateDbClusterInput> = s.object<CreateDbClusterInput>(
  {
    dbClusterIdentifier: s.string(),
    engine: engineSchema,
    engineVersion: s.optional(s.string()),
    masterUsername: s.optional(s.string()),
    masterUserPassword: s.optional(s.string()),
    databaseName: s.optional(s.string()),
    dbSubnetGroupName: s.optional(s.string()),
    vpcSecurityGroupIds: s.optional(s.array(s.string())),
    backupRetentionPeriod: s.optional(s.int()),
    dbClusterParameterGroupName: s.optional(s.string()),
    storageEncrypted: s.optional(s.boolean()),
    kmsKeyId: s.optional(s.string()),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    deletionProtection: s.optional(s.boolean()),
    enableCloudwatchLogsExports: s.optional(s.array(s.string())),
    _keysMap: {
      dbClusterIdentifier: "DBClusterIdentifier",
      engine: "Engine",
      engineVersion: "EngineVersion",
      masterUsername: "MasterUsername",
      masterUserPassword: "MasterUserPassword",
      databaseName: "DatabaseName",
      dbSubnetGroupName: "DBSubnetGroupName",
      vpcSecurityGroupIds: "VpcSecurityGroupIds",
      backupRetentionPeriod: "BackupRetentionPeriod",
      dbClusterParameterGroupName: "DBClusterParameterGroupName",
      storageEncrypted: "StorageEncrypted",
      kmsKeyId: "KmsKeyId",
      tags: "Tags",
      deletionProtection: "DeletionProtection",
      enableCloudwatchLogsExports: "EnableCloudwatchLogsExports",
    },
  },
  { additionalProperties: s.json() },
);
