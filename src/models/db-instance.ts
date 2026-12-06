import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { endpointSchema, type Endpoint } from "./endpoint.js";

export type DbInstance = {
  dbInstanceIdentifier?: string;
  dbInstanceClass?: string;
  engine?: string;
  dbInstanceStatus?: string;
  dbClusterIdentifier?: string;
  endpoint?: Endpoint;
  availabilityZone?: string;
  publiclyAccessible?: boolean;
  storageEncrypted?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dbInstanceSchema: Schema<DbInstance> = s.object<DbInstance>(
  {
    dbInstanceIdentifier: s.optional(s.string()),
    dbInstanceClass: s.optional(s.string()),
    engine: s.optional(s.string()),
    dbInstanceStatus: s.optional(s.string()),
    dbClusterIdentifier: s.optional(s.string()),
    endpoint: s.optional(s.lazy(() => endpointSchema)),
    availabilityZone: s.optional(s.string()),
    publiclyAccessible: s.optional(s.boolean()),
    storageEncrypted: s.optional(s.boolean()),
    _keysMap: {
      dbInstanceIdentifier: "DBInstanceIdentifier",
      dbInstanceClass: "DBInstanceClass",
      engine: "Engine",
      dbInstanceStatus: "DBInstanceStatus",
      dbClusterIdentifier: "DBClusterIdentifier",
      endpoint: "Endpoint",
      availabilityZone: "AvailabilityZone",
      publiclyAccessible: "PubliclyAccessible",
      storageEncrypted: "StorageEncrypted",
    },
  },
  { additionalProperties: s.json() },
);
