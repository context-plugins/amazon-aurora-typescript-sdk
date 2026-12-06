import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DbClusterMember = {
  dbInstanceIdentifier?: string;
  isClusterWriter?: boolean;
  dbClusterParameterGroupStatus?: string;
  promotionTier?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dbClusterMemberSchema: Schema<DbClusterMember> = s.object<DbClusterMember>(
  {
    dbInstanceIdentifier: s.optional(s.string()),
    isClusterWriter: s.optional(s.boolean()),
    dbClusterParameterGroupStatus: s.optional(s.string()),
    promotionTier: s.optional(s.int()),
    _keysMap: {
      dbInstanceIdentifier: "DBInstanceIdentifier",
      isClusterWriter: "IsClusterWriter",
      dbClusterParameterGroupStatus: "DBClusterParameterGroupStatus",
      promotionTier: "PromotionTier",
    },
  },
  { additionalProperties: s.json() },
);
