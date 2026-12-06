import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateGlobalClusterInput = {
  globalClusterIdentifier: string;
  sourceDbClusterIdentifier?: string;
  engine?: string;
  engineVersion?: string;
  databaseName?: string;
  storageEncrypted?: boolean;
  deletionProtection?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createGlobalClusterInputSchema: Schema<CreateGlobalClusterInput> =
  s.object<CreateGlobalClusterInput>(
    {
      globalClusterIdentifier: s.string(),
      sourceDbClusterIdentifier: s.optional(s.string()),
      engine: s.optional(s.string()),
      engineVersion: s.optional(s.string()),
      databaseName: s.optional(s.string()),
      storageEncrypted: s.optional(s.boolean()),
      deletionProtection: s.optional(s.boolean()),
      _keysMap: {
        globalClusterIdentifier: "GlobalClusterIdentifier",
        sourceDbClusterIdentifier: "SourceDBClusterIdentifier",
        engine: "Engine",
        engineVersion: "EngineVersion",
        databaseName: "DatabaseName",
        storageEncrypted: "StorageEncrypted",
        deletionProtection: "DeletionProtection",
      },
    },
    { additionalProperties: s.json() },
  );
