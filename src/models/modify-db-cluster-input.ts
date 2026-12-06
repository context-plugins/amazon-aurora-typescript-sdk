import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ModifyDbClusterInput = {
  dbClusterIdentifier: string;
  newDbClusterIdentifier?: string;
  backupRetentionPeriod?: number;
  dbClusterParameterGroupName?: string;
  vpcSecurityGroupIds?: string[];
  applyImmediately?: boolean;
  masterUserPassword?: string;
  deletionProtection?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modifyDbClusterInputSchema: Schema<ModifyDbClusterInput> = s.object<ModifyDbClusterInput>(
  {
    dbClusterIdentifier: s.string(),
    newDbClusterIdentifier: s.optional(s.string()),
    backupRetentionPeriod: s.optional(s.int()),
    dbClusterParameterGroupName: s.optional(s.string()),
    vpcSecurityGroupIds: s.optional(s.array(s.string())),
    applyImmediately: s.optional(s.boolean()),
    masterUserPassword: s.optional(s.string()),
    deletionProtection: s.optional(s.boolean()),
    _keysMap: {
      dbClusterIdentifier: "DBClusterIdentifier",
      newDbClusterIdentifier: "NewDBClusterIdentifier",
      backupRetentionPeriod: "BackupRetentionPeriod",
      dbClusterParameterGroupName: "DBClusterParameterGroupName",
      vpcSecurityGroupIds: "VpcSecurityGroupIds",
      applyImmediately: "ApplyImmediately",
      masterUserPassword: "MasterUserPassword",
      deletionProtection: "DeletionProtection",
    },
  },
  { additionalProperties: s.json() },
);
