import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type VpcSecurityGroupMembership = {
  vpcSecurityGroupId?: string;
  status?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vpcSecurityGroupMembershipSchema: Schema<VpcSecurityGroupMembership> =
  s.object<VpcSecurityGroupMembership>(
    {
      vpcSecurityGroupId: s.optional(s.string()),
      status: s.optional(s.string()),
      _keysMap: {
        vpcSecurityGroupId: "VpcSecurityGroupId",
        status: "Status",
      },
    },
    { additionalProperties: s.json() },
  );
