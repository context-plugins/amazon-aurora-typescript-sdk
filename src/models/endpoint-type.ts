import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const EndpointType = {
  Reader: "READER",
  Any: "ANY",
} as const;
export type EndpointType = (typeof EndpointType)[keyof typeof EndpointType] | (string & {});

export const endpointTypeSchema: EnumSchema<EndpointType> = s.enumOf<EndpointType>(EndpointType);
