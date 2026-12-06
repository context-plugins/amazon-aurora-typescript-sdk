import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dbClusterMemberSchema, type DbClusterMember } from "./db-cluster-member.js";
import {
  vpcSecurityGroupMembershipSchema,
  type VpcSecurityGroupMembership,
} from "./vpc-security-group-membership.js";

export type DbCluster = {
  dbClusterIdentifier?: string;
  dbClusterArn?: string;
  status?: string;
  engine?: string;
  engineVersion?: string;
  endpoint?: string;
  readerEndpoint?: string;
  multiAz?: boolean;
  databaseName?: string;
  backupRetentionPeriod?: number;
  dbClusterParameterGroup?: string;
  dbSubnetGroup?: string;
  vpcSecurityGroups?: VpcSecurityGroupMembership[];
  clusterCreateTime?: Date;
  masterUsername?: string;
  storageEncrypted?: boolean;
  kmsKeyId?: string;
  dbClusterMembers?: DbClusterMember[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dbClusterSchema: Schema<DbCluster> = s.object<DbCluster>(
  {
    dbClusterIdentifier: s.optional(s.string()),
    dbClusterArn: s.optional(s.string()),
    status: s.optional(s.string()),
    engine: s.optional(s.string()),
    engineVersion: s.optional(s.string()),
    endpoint: s.optional(s.string()),
    readerEndpoint: s.optional(s.string()),
    multiAz: s.optional(s.boolean()),
    databaseName: s.optional(s.string()),
    backupRetentionPeriod: s.optional(s.int()),
    dbClusterParameterGroup: s.optional(s.string()),
    dbSubnetGroup: s.optional(s.string()),
    vpcSecurityGroups: s.optional(s.array(s.lazy(() => vpcSecurityGroupMembershipSchema))),
    clusterCreateTime: s.optional(s.dateTime()),
    masterUsername: s.optional(s.string()),
    storageEncrypted: s.optional(s.boolean()),
    kmsKeyId: s.optional(s.string()),
    dbClusterMembers: s.optional(s.array(s.lazy(() => dbClusterMemberSchema))),
    _keysMap: {
      dbClusterIdentifier: "DBClusterIdentifier",
      dbClusterArn: "DBClusterArn",
      status: "Status",
      engine: "Engine",
      engineVersion: "EngineVersion",
      endpoint: "Endpoint",
      readerEndpoint: "ReaderEndpoint",
      multiAz: "MultiAZ",
      databaseName: "DatabaseName",
      backupRetentionPeriod: "BackupRetentionPeriod",
      dbClusterParameterGroup: "DBClusterParameterGroup",
      dbSubnetGroup: "DBSubnetGroup",
      vpcSecurityGroups: "VpcSecurityGroups",
      clusterCreateTime: "ClusterCreateTime",
      masterUsername: "MasterUsername",
      storageEncrypted: "StorageEncrypted",
      kmsKeyId: "KmsKeyId",
      dbClusterMembers: "DBClusterMembers",
    },
  },
  { additionalProperties: s.json() },
);
