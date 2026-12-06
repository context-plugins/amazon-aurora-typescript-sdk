import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  createGlobalClusterInputSchema,
  type CreateGlobalClusterInput,
} from "../models/create-global-cluster-input.js";
import {
  createGlobalClusterOutputSchema,
  type CreateGlobalClusterOutput,
} from "../models/create-global-cluster-output.js";
import {
  deleteGlobalClusterInputSchema,
  type DeleteGlobalClusterInput,
} from "../models/delete-global-cluster-input.js";
import {
  deleteGlobalClusterOutputSchema,
  type DeleteGlobalClusterOutput,
} from "../models/delete-global-cluster-output.js";
import {
  describeGlobalClustersInputSchema,
  type DescribeGlobalClustersInput,
} from "../models/describe-global-clusters-input.js";
import {
  describeGlobalClustersOutputSchema,
  type DescribeGlobalClustersOutput,
} from "../models/describe-global-clusters-output.js";
import type { Servers } from "../servers.js";

/**
 * Operations for managing Aurora Global Databases
 */
export class GlobalClusters {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Amazon Aurora Create Global Cluster
   *
   * @remarks
   * Creates an Aurora global database spread across multiple Amazon Web Services Regions.
   *
   * @returns Global cluster created successfully
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonAuroraError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createGlobalCluster(
    request: GlobalClusters.CreateGlobalClusterRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateGlobalClusterOutput, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateGlobalCluster"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: createGlobalClusterInputSchema },
      },
      {
        success: { kind: "json", schema: createGlobalClusterOutputSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Amazon Aurora Delete Global Cluster
   *
   * @remarks
   * Deletes a global database cluster. The primary and secondary clusters must already be detached
   * or deleted before attempting to delete a global cluster.
   *
   * @returns Global cluster deleted successfully
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonAuroraError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteGlobalCluster(
    request: GlobalClusters.DeleteGlobalClusterRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteGlobalClusterOutput, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteGlobalCluster"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: deleteGlobalClusterInputSchema },
      },
      {
        success: { kind: "json", schema: deleteGlobalClusterOutputSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Amazon Aurora Describe Global Clusters
   *
   * @remarks
   * Returns information about Aurora global database clusters.
   *
   * @returns Global clusters described successfully
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonAuroraError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeGlobalClusters(
    request: GlobalClusters.DescribeGlobalClustersRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeGlobalClustersOutput, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeGlobalClusters"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: describeGlobalClustersInputSchema },
      },
      {
        success: { kind: "json", schema: describeGlobalClustersOutputSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }
}

export namespace GlobalClusters {
  export type CreateGlobalClusterRequest = {
    body: CreateGlobalClusterInput;
  };

  export type DeleteGlobalClusterRequest = {
    body: DeleteGlobalClusterInput;
  };

  export type DescribeGlobalClustersRequest = {
    body: DescribeGlobalClustersInput;
  };
}
