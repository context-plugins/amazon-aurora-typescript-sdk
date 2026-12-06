import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  createDbClusterParameterGroupInputSchema,
  type CreateDbClusterParameterGroupInput,
} from "../models/create-db-cluster-parameter-group-input.js";
import {
  createDbClusterParameterGroupOutputSchema,
  type CreateDbClusterParameterGroupOutput,
} from "../models/create-db-cluster-parameter-group-output.js";
import {
  describeDbClusterParameterGroupsInputSchema,
  type DescribeDbClusterParameterGroupsInput,
} from "../models/describe-db-cluster-parameter-groups-input.js";
import {
  describeDbClusterParameterGroupsOutputSchema,
  type DescribeDbClusterParameterGroupsOutput,
} from "../models/describe-db-cluster-parameter-groups-output.js";
import type { Servers } from "../servers.js";

/**
 * Operations for managing Aurora cluster parameter groups
 */
export class DbClusterParameterGroups {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Amazon Aurora Create DB Cluster Parameter Group
   *
   * @remarks
   * Creates a new DB cluster parameter group. Parameters in a DB cluster parameter group apply to
   * all of the instances in a DB cluster.
   *
   * @returns DB cluster parameter group created successfully
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonAuroraError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createDbClusterParameterGroup(
    request: DbClusterParameterGroups.CreateDbClusterParameterGroupRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateDbClusterParameterGroupOutput, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateDBClusterParameterGroup"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: createDbClusterParameterGroupInputSchema },
      },
      {
        success: { kind: "json", schema: createDbClusterParameterGroupOutputSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Amazon Aurora Describe DB Cluster Parameter Groups
   *
   * @remarks
   * Returns a list of DBClusterParameterGroup descriptions.
   *
   * @returns DB cluster parameter groups described successfully
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonAuroraError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeDbClusterParameterGroups(
    request: DbClusterParameterGroups.DescribeDbClusterParameterGroupsRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeDbClusterParameterGroupsOutput, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeDBClusterParameterGroups"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: describeDbClusterParameterGroupsInputSchema },
      },
      {
        success: { kind: "json", schema: describeDbClusterParameterGroupsOutputSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }
}

export namespace DbClusterParameterGroups {
  export type CreateDbClusterParameterGroupRequest = {
    body: CreateDbClusterParameterGroupInput;
  };

  export type DescribeDbClusterParameterGroupsRequest = {
    body: DescribeDbClusterParameterGroupsInput;
  };
}
