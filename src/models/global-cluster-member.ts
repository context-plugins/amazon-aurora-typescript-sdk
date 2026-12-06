import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GlobalClusterMember = {
  dbClusterArn?: string;
  readers?: string[];
  isWriter?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const globalClusterMemberSchema: Schema<GlobalClusterMember> = s.object<GlobalClusterMember>(
  {
    dbClusterArn: s.optional(s.string()),
    readers: s.optional(s.array(s.string())),
    isWriter: s.optional(s.boolean()),
    _keysMap: {
      dbClusterArn: "DBClusterArn",
      readers: "Readers",
      isWriter: "IsWriter",
    },
  },
  { additionalProperties: s.json() },
);
