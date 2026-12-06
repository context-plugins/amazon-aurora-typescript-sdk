import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { globalClusterMemberSchema, type GlobalClusterMember } from "./global-cluster-member.js";

export type GlobalCluster = {
  globalClusterIdentifier?: string;
  globalClusterArn?: string;
  status?: string;
  engine?: string;
  engineVersion?: string;
  databaseName?: string;
  storageEncrypted?: boolean;
  deletionProtection?: boolean;
  globalClusterMembers?: GlobalClusterMember[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const globalClusterSchema: Schema<GlobalCluster> = s.object<GlobalCluster>(
  {
    globalClusterIdentifier: s.optional(s.string()),
    globalClusterArn: s.optional(s.string()),
    status: s.optional(s.string()),
    engine: s.optional(s.string()),
    engineVersion: s.optional(s.string()),
    databaseName: s.optional(s.string()),
    storageEncrypted: s.optional(s.boolean()),
    deletionProtection: s.optional(s.boolean()),
    globalClusterMembers: s.optional(s.array(s.lazy(() => globalClusterMemberSchema))),
    _keysMap: {
      globalClusterIdentifier: "GlobalClusterIdentifier",
      globalClusterArn: "GlobalClusterArn",
      status: "Status",
      engine: "Engine",
      engineVersion: "EngineVersion",
      databaseName: "DatabaseName",
      storageEncrypted: "StorageEncrypted",
      deletionProtection: "DeletionProtection",
      globalClusterMembers: "GlobalClusterMembers",
    },
  },
  { additionalProperties: s.json() },
);
