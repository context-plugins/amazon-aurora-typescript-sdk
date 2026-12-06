import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { endpointTypeSchema, type EndpointType } from "./endpoint-type.js";
import { tagSchema, type Tag } from "./tag.js";

export type CreateDbClusterEndpointInput = {
  dbClusterIdentifier: string;
  dbClusterEndpointIdentifier: string;
  endpointType: EndpointType;
  staticMembers?: string[];
  excludedMembers?: string[];
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createDbClusterEndpointInputSchema: Schema<CreateDbClusterEndpointInput> =
  s.object<CreateDbClusterEndpointInput>(
    {
      dbClusterIdentifier: s.string(),
      dbClusterEndpointIdentifier: s.string(),
      endpointType: endpointTypeSchema,
      staticMembers: s.optional(s.array(s.string())),
      excludedMembers: s.optional(s.array(s.string())),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      _keysMap: {
        dbClusterIdentifier: "DBClusterIdentifier",
        dbClusterEndpointIdentifier: "DBClusterEndpointIdentifier",
        endpointType: "EndpointType",
        staticMembers: "StaticMembers",
        excludedMembers: "ExcludedMembers",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
