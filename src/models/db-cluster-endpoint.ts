import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DbClusterEndpoint = {
  dbClusterEndpointIdentifier?: string;
  dbClusterIdentifier?: string;
  dbClusterEndpointArn?: string;
  endpoint?: string;
  status?: string;
  endpointType?: string;
  customEndpointType?: string;
  staticMembers?: string[];
  excludedMembers?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dbClusterEndpointSchema: Schema<DbClusterEndpoint> = s.object<DbClusterEndpoint>(
  {
    dbClusterEndpointIdentifier: s.optional(s.string()),
    dbClusterIdentifier: s.optional(s.string()),
    dbClusterEndpointArn: s.optional(s.string()),
    endpoint: s.optional(s.string()),
    status: s.optional(s.string()),
    endpointType: s.optional(s.string()),
    customEndpointType: s.optional(s.string()),
    staticMembers: s.optional(s.array(s.string())),
    excludedMembers: s.optional(s.array(s.string())),
    _keysMap: {
      dbClusterEndpointIdentifier: "DBClusterEndpointIdentifier",
      dbClusterIdentifier: "DBClusterIdentifier",
      dbClusterEndpointArn: "DBClusterEndpointArn",
      endpoint: "Endpoint",
      status: "Status",
      endpointType: "EndpointType",
      customEndpointType: "CustomEndpointType",
      staticMembers: "StaticMembers",
      excludedMembers: "ExcludedMembers",
    },
  },
  { additionalProperties: s.json() },
);
