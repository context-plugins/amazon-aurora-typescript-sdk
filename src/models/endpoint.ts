import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Endpoint = {
  address?: string;
  port?: number;
  hostedZoneId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const endpointSchema: Schema<Endpoint> = s.object<Endpoint>(
  {
    address: s.optional(s.string()),
    port: s.optional(s.int()),
    hostedZoneId: s.optional(s.string()),
    _keysMap: {
      address: "Address",
      port: "Port",
      hostedZoneId: "HostedZoneId",
    },
  },
  { additionalProperties: s.json() },
);
