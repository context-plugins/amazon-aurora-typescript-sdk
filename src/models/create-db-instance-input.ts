import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { engineSchema, type Engine } from "./engine.js";
import { tagSchema, type Tag } from "./tag.js";

export type CreateDbInstanceInput = {
  dbInstanceIdentifier: string;
  dbInstanceClass: string;
  engine: Engine;
  dbClusterIdentifier: string;
  availabilityZone?: string;
  publiclyAccessible?: boolean;
  autoMinorVersionUpgrade?: boolean;
  promotionTier?: number;
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createDbInstanceInputSchema: Schema<CreateDbInstanceInput> = s.object<CreateDbInstanceInput>(
  {
    dbInstanceIdentifier: s.string(),
    dbInstanceClass: s.string(),
    engine: engineSchema,
    dbClusterIdentifier: s.string(),
    availabilityZone: s.optional(s.string()),
    publiclyAccessible: s.optional(s.boolean()),
    autoMinorVersionUpgrade: s.optional(s.boolean()),
    promotionTier: s.optional(s.int()),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    _keysMap: {
      dbInstanceIdentifier: "DBInstanceIdentifier",
      dbInstanceClass: "DBInstanceClass",
      engine: "Engine",
      dbClusterIdentifier: "DBClusterIdentifier",
      availabilityZone: "AvailabilityZone",
      publiclyAccessible: "PubliclyAccessible",
      autoMinorVersionUpgrade: "AutoMinorVersionUpgrade",
      promotionTier: "PromotionTier",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
