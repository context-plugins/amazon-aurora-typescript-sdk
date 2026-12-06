import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  createDbClusterEndpointInputSchema,
  type CreateDbClusterEndpointInput,
} from "../models/create-db-cluster-endpoint-input.js";
import {
  createDbClusterEndpointOutputSchema,
  type CreateDbClusterEndpointOutput,
} from "../models/create-db-cluster-endpoint-output.js";
import {
  describeDbClusterEndpointsInputSchema,
  type DescribeDbClusterEndpointsInput,
} from "../models/describe-db-cluster-endpoints-input.js";
import {
  describeDbClusterEndpointsOutputSchema,
  type DescribeDbClusterEndpointsOutput,
} from "../models/describe-db-cluster-endpoints-output.js";
import type { Servers } from "../servers.js";

/**
 * Operations for managing Aurora cluster endpoints
 */
export class DbClusterEndpoints {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Amazon Aurora Create DB Cluster Endpoint
   *
   * @remarks
   * Creates a new custom endpoint and associates it with an Amazon Aurora DB cluster.
   *
   * @returns DB cluster endpoint created successfully
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonAuroraError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createDbClusterEndpoint(
    request: DbClusterEndpoints.CreateDbClusterEndpointRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateDbClusterEndpointOutput, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateDBClusterEndpoint"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: createDbClusterEndpointInputSchema },
      },
      {
        success: { kind: "json", schema: createDbClusterEndpointOutputSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Amazon Aurora Describe DB Cluster Endpoints
   *
   * @remarks
   * Returns information about endpoints for an Amazon Aurora DB cluster.
   *
   * @returns DB cluster endpoints described successfully
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonAuroraError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeDbClusterEndpoints(
    request: DbClusterEndpoints.DescribeDbClusterEndpointsRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeDbClusterEndpointsOutput, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeDBClusterEndpoints"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: describeDbClusterEndpointsInputSchema },
      },
      {
        success: { kind: "json", schema: describeDbClusterEndpointsOutputSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }
}

export namespace DbClusterEndpoints {
  export type CreateDbClusterEndpointRequest = {
    body: CreateDbClusterEndpointInput;
  };

  export type DescribeDbClusterEndpointsRequest = {
    body: DescribeDbClusterEndpointsInput;
  };
}
