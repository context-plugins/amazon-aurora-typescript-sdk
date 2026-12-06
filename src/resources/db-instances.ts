import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  createDbInstanceInputSchema,
  type CreateDbInstanceInput,
} from "../models/create-db-instance-input.js";
import {
  createDbInstanceOutputSchema,
  type CreateDbInstanceOutput,
} from "../models/create-db-instance-output.js";
import {
  deleteDbInstanceInputSchema,
  type DeleteDbInstanceInput,
} from "../models/delete-db-instance-input.js";
import {
  deleteDbInstanceOutputSchema,
  type DeleteDbInstanceOutput,
} from "../models/delete-db-instance-output.js";
import {
  describeDbInstancesInputSchema,
  type DescribeDbInstancesInput,
} from "../models/describe-db-instances-input.js";
import {
  describeDbInstancesOutputSchema,
  type DescribeDbInstancesOutput,
} from "../models/describe-db-instances-output.js";
import type { Servers } from "../servers.js";

/**
 * Operations for managing Aurora DB instances within clusters
 */
export class DbInstances {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Amazon Aurora Create DB Instance
   *
   * @remarks
   * Creates a new DB instance. DB instances are the compute and memory capacity of an Aurora DB
   * cluster.
   *
   * @returns DB instance created successfully
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonAuroraError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createDbInstance(
    request: DbInstances.CreateDbInstanceRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateDbInstanceOutput, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateDBInstance"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: createDbInstanceInputSchema },
      },
      {
        success: { kind: "json", schema: createDbInstanceOutputSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Amazon Aurora Delete DB Instance
   *
   * @remarks
   * Deletes a previously provisioned DB instance.
   *
   * @returns DB instance deleted successfully
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonAuroraError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteDbInstance(
    request: DbInstances.DeleteDbInstanceRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteDbInstanceOutput, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteDBInstance"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: deleteDbInstanceInputSchema },
      },
      {
        success: { kind: "json", schema: deleteDbInstanceOutputSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Amazon Aurora Describe DB Instances
   *
   * @remarks
   * Returns information about provisioned RDS instances associated with Aurora clusters.
   *
   * @returns DB instances described successfully
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonAuroraError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeDbInstances(
    request: DbInstances.DescribeDbInstancesRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeDbInstancesOutput, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeDBInstances"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: describeDbInstancesInputSchema },
      },
      {
        success: { kind: "json", schema: describeDbInstancesOutputSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }
}

export namespace DbInstances {
  export type CreateDbInstanceRequest = {
    body: CreateDbInstanceInput;
  };

  export type DeleteDbInstanceRequest = {
    body: DeleteDbInstanceInput;
  };

  export type DescribeDbInstancesRequest = {
    body: DescribeDbInstancesInput;
  };
}
