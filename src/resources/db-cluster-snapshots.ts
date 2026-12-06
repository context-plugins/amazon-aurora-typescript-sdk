import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  createDbClusterSnapshotInputSchema,
  type CreateDbClusterSnapshotInput,
} from "../models/create-db-cluster-snapshot-input.js";
import {
  createDbClusterSnapshotOutputSchema,
  type CreateDbClusterSnapshotOutput,
} from "../models/create-db-cluster-snapshot-output.js";
import {
  deleteDbClusterSnapshotInputSchema,
  type DeleteDbClusterSnapshotInput,
} from "../models/delete-db-cluster-snapshot-input.js";
import {
  deleteDbClusterSnapshotOutputSchema,
  type DeleteDbClusterSnapshotOutput,
} from "../models/delete-db-cluster-snapshot-output.js";
import {
  describeDbClusterSnapshotsInputSchema,
  type DescribeDbClusterSnapshotsInput,
} from "../models/describe-db-cluster-snapshots-input.js";
import {
  describeDbClusterSnapshotsOutputSchema,
  type DescribeDbClusterSnapshotsOutput,
} from "../models/describe-db-cluster-snapshots-output.js";
import type { Servers } from "../servers.js";

/**
 * Operations for managing Aurora cluster snapshots
 */
export class DbClusterSnapshots {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Amazon Aurora Create DB Cluster Snapshot
   *
   * @remarks
   * Creates a snapshot of a DB cluster.
   *
   * @returns DB cluster snapshot created successfully
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonAuroraError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createDbClusterSnapshot(
    request: DbClusterSnapshots.CreateDbClusterSnapshotRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateDbClusterSnapshotOutput, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateDBClusterSnapshot"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: createDbClusterSnapshotInputSchema },
      },
      {
        success: { kind: "json", schema: createDbClusterSnapshotOutputSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Amazon Aurora Delete DB Cluster Snapshot
   *
   * @remarks
   * Deletes a DB cluster snapshot. If the snapshot is being copied, the copy operation is
   * terminated.
   *
   * @returns DB cluster snapshot deleted successfully
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonAuroraError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteDbClusterSnapshot(
    request: DbClusterSnapshots.DeleteDbClusterSnapshotRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteDbClusterSnapshotOutput, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteDBClusterSnapshot"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: deleteDbClusterSnapshotInputSchema },
      },
      {
        success: { kind: "json", schema: deleteDbClusterSnapshotOutputSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Amazon Aurora Describe DB Cluster Snapshots
   *
   * @remarks
   * Returns information about DB cluster snapshots.
   *
   * @returns DB cluster snapshots described successfully
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonAuroraError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeDbClusterSnapshots(
    request: DbClusterSnapshots.DescribeDbClusterSnapshotsRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeDbClusterSnapshotsOutput, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeDBClusterSnapshots"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: describeDbClusterSnapshotsInputSchema },
      },
      {
        success: { kind: "json", schema: describeDbClusterSnapshotsOutputSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }
}

export namespace DbClusterSnapshots {
  export type CreateDbClusterSnapshotRequest = {
    body: CreateDbClusterSnapshotInput;
  };

  export type DeleteDbClusterSnapshotRequest = {
    body: DeleteDbClusterSnapshotInput;
  };

  export type DescribeDbClusterSnapshotsRequest = {
    body: DescribeDbClusterSnapshotsInput;
  };
}
