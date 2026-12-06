import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DbClusterSnapshot = {
  dbClusterSnapshotIdentifier?: string;
  dbClusterIdentifier?: string;
  status?: string;
  engine?: string;
  engineVersion?: string;
  snapshotCreateTime?: Date;
  snapshotType?: string;
  allocatedStorage?: number;
  masterUsername?: string;
  dbClusterSnapshotArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dbClusterSnapshotSchema: Schema<DbClusterSnapshot> = s.object<DbClusterSnapshot>(
  {
    dbClusterSnapshotIdentifier: s.optional(s.string()),
    dbClusterIdentifier: s.optional(s.string()),
    status: s.optional(s.string()),
    engine: s.optional(s.string()),
    engineVersion: s.optional(s.string()),
    snapshotCreateTime: s.optional(s.dateTime()),
    snapshotType: s.optional(s.string()),
    allocatedStorage: s.optional(s.int()),
    masterUsername: s.optional(s.string()),
    dbClusterSnapshotArn: s.optional(s.string()),
    _keysMap: {
      dbClusterSnapshotIdentifier: "DBClusterSnapshotIdentifier",
      dbClusterIdentifier: "DBClusterIdentifier",
      status: "Status",
      engine: "Engine",
      engineVersion: "EngineVersion",
      snapshotCreateTime: "SnapshotCreateTime",
      snapshotType: "SnapshotType",
      allocatedStorage: "AllocatedStorage",
      masterUsername: "MasterUsername",
      dbClusterSnapshotArn: "DBClusterSnapshotArn",
    },
  },
  { additionalProperties: s.json() },
);
