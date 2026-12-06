export { AmazonAuroraClient } from "./client.js";
export type { ClientOptions } from "./client-options.js";

export type { SecretProvider } from "./core/auth/credentials.js";

export { DbClusterEndpoints } from "./resources/db-cluster-endpoints.js";
export { DbClusterParameterGroups } from "./resources/db-cluster-parameter-groups.js";
export { DbClusterSnapshots } from "./resources/db-cluster-snapshots.js";
export { DbClusters } from "./resources/db-clusters.js";
export { DbInstances } from "./resources/db-instances.js";
export { GlobalClusters } from "./resources/global-clusters.js";

export {
  createDbClusterEndpointInputSchema,
  type CreateDbClusterEndpointInput,
} from "./models/create-db-cluster-endpoint-input.js";
export {
  createDbClusterEndpointOutputSchema,
  type CreateDbClusterEndpointOutput,
} from "./models/create-db-cluster-endpoint-output.js";
export { createDbClusterInputSchema, type CreateDbClusterInput } from "./models/create-db-cluster-input.js";
export {
  createDbClusterOutputSchema,
  type CreateDbClusterOutput,
} from "./models/create-db-cluster-output.js";
export {
  createDbClusterParameterGroupInputSchema,
  type CreateDbClusterParameterGroupInput,
} from "./models/create-db-cluster-parameter-group-input.js";
export {
  createDbClusterParameterGroupOutputSchema,
  type CreateDbClusterParameterGroupOutput,
} from "./models/create-db-cluster-parameter-group-output.js";
export {
  createDbClusterParameterGroupResultSchema,
  type CreateDbClusterParameterGroupResult,
} from "./models/create-db-cluster-parameter-group-result.js";
export {
  createDbClusterResultSchema,
  type CreateDbClusterResult,
} from "./models/create-db-cluster-result.js";
export {
  createDbClusterSnapshotInputSchema,
  type CreateDbClusterSnapshotInput,
} from "./models/create-db-cluster-snapshot-input.js";
export {
  createDbClusterSnapshotOutputSchema,
  type CreateDbClusterSnapshotOutput,
} from "./models/create-db-cluster-snapshot-output.js";
export {
  createDbClusterSnapshotResultSchema,
  type CreateDbClusterSnapshotResult,
} from "./models/create-db-cluster-snapshot-result.js";
export {
  createDbInstanceInputSchema,
  type CreateDbInstanceInput,
} from "./models/create-db-instance-input.js";
export {
  createDbInstanceOutputSchema,
  type CreateDbInstanceOutput,
} from "./models/create-db-instance-output.js";
export {
  createDbInstanceResultSchema,
  type CreateDbInstanceResult,
} from "./models/create-db-instance-result.js";
export {
  createGlobalClusterInputSchema,
  type CreateGlobalClusterInput,
} from "./models/create-global-cluster-input.js";
export {
  createGlobalClusterOutputSchema,
  type CreateGlobalClusterOutput,
} from "./models/create-global-cluster-output.js";
export {
  createGlobalClusterResultSchema,
  type CreateGlobalClusterResult,
} from "./models/create-global-cluster-result.js";
export { dbClusterSchema, type DbCluster } from "./models/db-cluster.js";
export { dbClusterEndpointSchema, type DbClusterEndpoint } from "./models/db-cluster-endpoint.js";
export { dbClusterMemberSchema, type DbClusterMember } from "./models/db-cluster-member.js";
export {
  dbClusterParameterGroupSchema,
  type DbClusterParameterGroup,
} from "./models/db-cluster-parameter-group.js";
export { dbClusterSnapshotSchema, type DbClusterSnapshot } from "./models/db-cluster-snapshot.js";
export { dbInstanceSchema, type DbInstance } from "./models/db-instance.js";
export { deleteDbClusterInputSchema, type DeleteDbClusterInput } from "./models/delete-db-cluster-input.js";
export {
  deleteDbClusterOutputSchema,
  type DeleteDbClusterOutput,
} from "./models/delete-db-cluster-output.js";
export {
  deleteDbClusterResultSchema,
  type DeleteDbClusterResult,
} from "./models/delete-db-cluster-result.js";
export {
  deleteDbClusterSnapshotInputSchema,
  type DeleteDbClusterSnapshotInput,
} from "./models/delete-db-cluster-snapshot-input.js";
export {
  deleteDbClusterSnapshotOutputSchema,
  type DeleteDbClusterSnapshotOutput,
} from "./models/delete-db-cluster-snapshot-output.js";
export {
  deleteDbClusterSnapshotResultSchema,
  type DeleteDbClusterSnapshotResult,
} from "./models/delete-db-cluster-snapshot-result.js";
export {
  deleteDbInstanceInputSchema,
  type DeleteDbInstanceInput,
} from "./models/delete-db-instance-input.js";
export {
  deleteDbInstanceOutputSchema,
  type DeleteDbInstanceOutput,
} from "./models/delete-db-instance-output.js";
export {
  deleteDbInstanceResultSchema,
  type DeleteDbInstanceResult,
} from "./models/delete-db-instance-result.js";
export {
  deleteGlobalClusterInputSchema,
  type DeleteGlobalClusterInput,
} from "./models/delete-global-cluster-input.js";
export {
  deleteGlobalClusterOutputSchema,
  type DeleteGlobalClusterOutput,
} from "./models/delete-global-cluster-output.js";
export {
  deleteGlobalClusterResultSchema,
  type DeleteGlobalClusterResult,
} from "./models/delete-global-cluster-result.js";
export {
  describeDbClusterEndpointsInputSchema,
  type DescribeDbClusterEndpointsInput,
} from "./models/describe-db-cluster-endpoints-input.js";
export {
  describeDbClusterEndpointsOutputSchema,
  type DescribeDbClusterEndpointsOutput,
} from "./models/describe-db-cluster-endpoints-output.js";
export {
  describeDbClusterEndpointsResultSchema,
  type DescribeDbClusterEndpointsResult,
} from "./models/describe-db-cluster-endpoints-result.js";
export {
  describeDbClusterParameterGroupsInputSchema,
  type DescribeDbClusterParameterGroupsInput,
} from "./models/describe-db-cluster-parameter-groups-input.js";
export {
  describeDbClusterParameterGroupsOutputSchema,
  type DescribeDbClusterParameterGroupsOutput,
} from "./models/describe-db-cluster-parameter-groups-output.js";
export {
  describeDbClusterParameterGroupsResultSchema,
  type DescribeDbClusterParameterGroupsResult,
} from "./models/describe-db-cluster-parameter-groups-result.js";
export {
  describeDbClusterSnapshotsInputSchema,
  type DescribeDbClusterSnapshotsInput,
} from "./models/describe-db-cluster-snapshots-input.js";
export {
  describeDbClusterSnapshotsOutputSchema,
  type DescribeDbClusterSnapshotsOutput,
} from "./models/describe-db-cluster-snapshots-output.js";
export {
  describeDbClusterSnapshotsResultSchema,
  type DescribeDbClusterSnapshotsResult,
} from "./models/describe-db-cluster-snapshots-result.js";
export {
  describeDbClustersInputSchema,
  type DescribeDbClustersInput,
} from "./models/describe-db-clusters-input.js";
export {
  describeDbClustersOutputSchema,
  type DescribeDbClustersOutput,
} from "./models/describe-db-clusters-output.js";
export {
  describeDbClustersResultSchema,
  type DescribeDbClustersResult,
} from "./models/describe-db-clusters-result.js";
export {
  describeDbInstancesInputSchema,
  type DescribeDbInstancesInput,
} from "./models/describe-db-instances-input.js";
export {
  describeDbInstancesOutputSchema,
  type DescribeDbInstancesOutput,
} from "./models/describe-db-instances-output.js";
export {
  describeDbInstancesResultSchema,
  type DescribeDbInstancesResult,
} from "./models/describe-db-instances-result.js";
export {
  describeGlobalClustersInputSchema,
  type DescribeGlobalClustersInput,
} from "./models/describe-global-clusters-input.js";
export {
  describeGlobalClustersOutputSchema,
  type DescribeGlobalClustersOutput,
} from "./models/describe-global-clusters-output.js";
export {
  describeGlobalClustersResultSchema,
  type DescribeGlobalClustersResult,
} from "./models/describe-global-clusters-result.js";
export { endpointSchema, type Endpoint } from "./models/endpoint.js";
export { EndpointType, endpointTypeSchema } from "./models/endpoint-type.js";
export { Engine, engineSchema } from "./models/engine.js";
export { filterSchema, type Filter } from "./models/filter.js";
export { globalClusterSchema, type GlobalCluster } from "./models/global-cluster.js";
export { globalClusterMemberSchema, type GlobalClusterMember } from "./models/global-cluster-member.js";
export { modifyDbClusterInputSchema, type ModifyDbClusterInput } from "./models/modify-db-cluster-input.js";
export {
  modifyDbClusterOutputSchema,
  type ModifyDbClusterOutput,
} from "./models/modify-db-cluster-output.js";
export {
  modifyDbClusterResultSchema,
  type ModifyDbClusterResult,
} from "./models/modify-db-cluster-result.js";
export { rebootDbClusterInputSchema, type RebootDbClusterInput } from "./models/reboot-db-cluster-input.js";
export {
  rebootDbClusterOutputSchema,
  type RebootDbClusterOutput,
} from "./models/reboot-db-cluster-output.js";
export {
  rebootDbClusterResultSchema,
  type RebootDbClusterResult,
} from "./models/reboot-db-cluster-result.js";
export {
  restoreDbClusterFromSnapshotInputSchema,
  type RestoreDbClusterFromSnapshotInput,
} from "./models/restore-db-cluster-from-snapshot-input.js";
export {
  restoreDbClusterFromSnapshotOutputSchema,
  type RestoreDbClusterFromSnapshotOutput,
} from "./models/restore-db-cluster-from-snapshot-output.js";
export {
  restoreDbClusterFromSnapshotResultSchema,
  type RestoreDbClusterFromSnapshotResult,
} from "./models/restore-db-cluster-from-snapshot-result.js";
export { startDbClusterInputSchema, type StartDbClusterInput } from "./models/start-db-cluster-input.js";
export { startDbClusterOutputSchema, type StartDbClusterOutput } from "./models/start-db-cluster-output.js";
export { startDbClusterResultSchema, type StartDbClusterResult } from "./models/start-db-cluster-result.js";
export { stopDbClusterInputSchema, type StopDbClusterInput } from "./models/stop-db-cluster-input.js";
export { stopDbClusterOutputSchema, type StopDbClusterOutput } from "./models/stop-db-cluster-output.js";
export { stopDbClusterResultSchema, type StopDbClusterResult } from "./models/stop-db-cluster-result.js";
export { tagSchema, type Tag } from "./models/tag.js";
export {
  vpcSecurityGroupMembershipSchema,
  type VpcSecurityGroupMembership,
} from "./models/vpc-security-group-membership.js";

export {
  CoreError as AmazonAuroraError,
  ResponseError,
  DecodeError,
  EncodeError,
  ConnectionError,
  TimeoutError,
  AuthError,
  PaginationError,
  ConfigurationError,
} from "./core/errors.js";
export { ApiError } from "./core/api-error.js";
export { SchemaError } from "./core/validation/schema-error.js";
export {
  defaultLoggingOptions,
  type LoggingOptions,
  type RequestLoggingOptions,
  type Logger,
  type LogDetails,
  type HttpRequestDetails,
  type RequestHeadersDetails,
  type RequestBodyDetails,
  type HttpResponseDetails,
  type ResponseHeadersDetails,
  type HttpRetryingDetails,
  type HttpFailedDetails,
  type LogLevel,
} from "./core/logging.js";
export type { ApiPromise, ApiResult } from "./core/api-promise.js";
export type { Pageable, PageableApiResult } from "./core/pagination/pageable.js";
export type { HttpMethod, RequestOptions } from "./core/api-request.js";
export type { RetryOptions, RequestRetryOptions, RetryAttempt, RetryReason } from "./core/retry.js";
export type { HookOptions, BeforeRequestHook, AfterResponseHook, HookContext } from "./core/hooks.js";
export type { BinaryContent, BinaryData, BinaryErrorContent, FileData, FileInput } from "./core/binary.js";
export type { ErrorKind } from "./core/errors.js";
export type { Declared, Undeclared } from "./core/api-error.js";
export type { Schema, EnumSchema, Encoded, ValidationResult, JsonValue } from "./core/validation/schema.js";
