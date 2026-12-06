import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { createDbClusterInputSchema, type CreateDbClusterInput } from "../models/create-db-cluster-input.js";
import {
  createDbClusterOutputSchema,
  type CreateDbClusterOutput,
} from "../models/create-db-cluster-output.js";
import { deleteDbClusterInputSchema, type DeleteDbClusterInput } from "../models/delete-db-cluster-input.js";
import {
  deleteDbClusterOutputSchema,
  type DeleteDbClusterOutput,
} from "../models/delete-db-cluster-output.js";
import {
  describeDbClustersInputSchema,
  type DescribeDbClustersInput,
} from "../models/describe-db-clusters-input.js";
import {
  describeDbClustersOutputSchema,
  type DescribeDbClustersOutput,
} from "../models/describe-db-clusters-output.js";
import { modifyDbClusterInputSchema, type ModifyDbClusterInput } from "../models/modify-db-cluster-input.js";
import {
  modifyDbClusterOutputSchema,
  type ModifyDbClusterOutput,
} from "../models/modify-db-cluster-output.js";
import { rebootDbClusterInputSchema, type RebootDbClusterInput } from "../models/reboot-db-cluster-input.js";
import {
  rebootDbClusterOutputSchema,
  type RebootDbClusterOutput,
} from "../models/reboot-db-cluster-output.js";
import {
  restoreDbClusterFromSnapshotInputSchema,
  type RestoreDbClusterFromSnapshotInput,
} from "../models/restore-db-cluster-from-snapshot-input.js";
import {
  restoreDbClusterFromSnapshotOutputSchema,
  type RestoreDbClusterFromSnapshotOutput,
} from "../models/restore-db-cluster-from-snapshot-output.js";
import { startDbClusterInputSchema, type StartDbClusterInput } from "../models/start-db-cluster-input.js";
import { startDbClusterOutputSchema, type StartDbClusterOutput } from "../models/start-db-cluster-output.js";
import { stopDbClusterInputSchema, type StopDbClusterInput } from "../models/stop-db-cluster-input.js";
import { stopDbClusterOutputSchema, type StopDbClusterOutput } from "../models/stop-db-cluster-output.js";
import type { Servers } from "../servers.js";

/**
 * Operations for managing Aurora DB clusters
 */
export class DbClusters {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Amazon Aurora Create DB Cluster
   *
   * @remarks
   * Creates a new Amazon Aurora DB cluster. You can use the ReplicationSourceIdentifier parameter
   * to create an Amazon Aurora DB cluster as a read replica of another DB cluster.
   *
   * @returns DB cluster created successfully
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonAuroraError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createDbCluster(
    request: DbClusters.CreateDbClusterRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateDbClusterOutput, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateDBCluster"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: createDbClusterInputSchema },
      },
      {
        success: { kind: "json", schema: createDbClusterOutputSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Amazon Aurora Delete DB Cluster
   *
   * @remarks
   * Deletes a previously provisioned DB cluster. When you delete a DB cluster, all automated
   * backups for that DB cluster are deleted and can't be recovered.
   *
   * @returns DB cluster deleted successfully
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonAuroraError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteDbCluster(
    request: DbClusters.DeleteDbClusterRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteDbClusterOutput, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteDBCluster"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: deleteDbClusterInputSchema },
      },
      {
        success: { kind: "json", schema: deleteDbClusterOutputSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Amazon Aurora Describe DB Clusters
   *
   * @remarks
   * Returns information about provisioned Amazon Aurora DB clusters.
   *
   * @returns DB clusters described successfully
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonAuroraError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeDbClusters(
    request: DbClusters.DescribeDbClustersRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeDbClustersOutput, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeDBClusters"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: describeDbClustersInputSchema },
      },
      {
        success: { kind: "json", schema: describeDbClustersOutputSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Amazon Aurora Modify DB Cluster
   *
   * @remarks
   * Modifies settings for a DB cluster. You can change one or more database configuration
   * parameters by specifying these parameters and the new values in the request.
   *
   * @returns DB cluster modified successfully
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonAuroraError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  modifyDbCluster(
    request: DbClusters.ModifyDbClusterRequest,
    options?: RequestOptions,
  ): ApiPromise<ModifyDbClusterOutput, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ModifyDBCluster"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: modifyDbClusterInputSchema },
      },
      {
        success: { kind: "json", schema: modifyDbClusterOutputSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Amazon Aurora Reboot DB Cluster
   *
   * @remarks
   * Reboots an Amazon Aurora DB cluster.
   *
   * @returns DB cluster rebooted successfully
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonAuroraError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  rebootDbCluster(
    request: DbClusters.RebootDbClusterRequest,
    options?: RequestOptions,
  ): ApiPromise<RebootDbClusterOutput, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=RebootDBCluster"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: rebootDbClusterInputSchema },
      },
      {
        success: { kind: "json", schema: rebootDbClusterOutputSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Amazon Aurora Restore DB Cluster From Snapshot
   *
   * @remarks
   * Creates a new DB cluster from a DB snapshot or DB cluster snapshot.
   *
   * @returns DB cluster restore started successfully
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonAuroraError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  restoreDbClusterFromSnapshot(
    request: DbClusters.RestoreDbClusterFromSnapshotRequest,
    options?: RequestOptions,
  ): ApiPromise<RestoreDbClusterFromSnapshotOutput, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=RestoreDBClusterFromSnapshot"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: restoreDbClusterFromSnapshotInputSchema },
      },
      {
        success: { kind: "json", schema: restoreDbClusterFromSnapshotOutputSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Amazon Aurora Start DB Cluster
   *
   * @remarks
   * Starts an Amazon Aurora DB cluster that was stopped using the StopDBCluster action.
   *
   * @returns DB cluster started successfully
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonAuroraError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  startDbCluster(
    request: DbClusters.StartDbClusterRequest,
    options?: RequestOptions,
  ): ApiPromise<StartDbClusterOutput, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=StartDBCluster"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: startDbClusterInputSchema },
      },
      {
        success: { kind: "json", schema: startDbClusterOutputSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Amazon Aurora Stop DB Cluster
   *
   * @remarks
   * Stops an Amazon Aurora DB cluster. When you stop a DB cluster, Amazon RDS retains the DB
   * cluster's metadata, including its endpoints and DB parameter groups.
   *
   * @returns DB cluster stopped successfully
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonAuroraError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  stopDbCluster(
    request: DbClusters.StopDbClusterRequest,
    options?: RequestOptions,
  ): ApiPromise<StopDbClusterOutput, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=StopDBCluster"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: stopDbClusterInputSchema },
      },
      {
        success: { kind: "json", schema: stopDbClusterOutputSchema },
        errorFactory: ApiError,
      },
      options,
    );
  }
}

export namespace DbClusters {
  export type CreateDbClusterRequest = {
    body: CreateDbClusterInput;
  };

  export type DeleteDbClusterRequest = {
    body: DeleteDbClusterInput;
  };

  export type DescribeDbClustersRequest = {
    body: DescribeDbClustersInput;
  };

  export type ModifyDbClusterRequest = {
    body: ModifyDbClusterInput;
  };

  export type RebootDbClusterRequest = {
    body: RebootDbClusterInput;
  };

  export type RestoreDbClusterFromSnapshotRequest = {
    body: RestoreDbClusterFromSnapshotInput;
  };

  export type StartDbClusterRequest = {
    body: StartDbClusterInput;
  };

  export type StopDbClusterRequest = {
    body: StopDbClusterInput;
  };
}
