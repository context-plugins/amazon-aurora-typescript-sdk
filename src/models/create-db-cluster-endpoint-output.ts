import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateDbClusterEndpointOutput = {
  dbClusterEndpointIdentifier?: string;
  dbClusterIdentifier?: string;
  dbClusterEndpointArn?: string;
  endpoint?: string;
  status?: string;
  endpointType?: string;
  customEndpointType?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createDbClusterEndpointOutputSchema: Schema<CreateDbClusterEndpointOutput> =
  s.object<CreateDbClusterEndpointOutput>(
    {
      dbClusterEndpointIdentifier: s.optional(s.string()),
      dbClusterIdentifier: s.optional(s.string()),
      dbClusterEndpointArn: s.optional(s.string()),
      endpoint: s.optional(s.string()),
      status: s.optional(s.string()),
      endpointType: s.optional(s.string()),
      customEndpointType: s.optional(s.string()),
      _keysMap: {
        dbClusterEndpointIdentifier: "DBClusterEndpointIdentifier",
        dbClusterIdentifier: "DBClusterIdentifier",
        dbClusterEndpointArn: "DBClusterEndpointArn",
        endpoint: "Endpoint",
        status: "Status",
        endpointType: "EndpointType",
        customEndpointType: "CustomEndpointType",
      },
    },
    { additionalProperties: s.json() },
  );
