<!-- Generated file — do not edit; regenerated with the SDK. -->

# DbClusters — operations

Accessor: `client.dbClusters` · Source: `src/resources/db-clusters.ts` · 8 operations · Request types: namespace `DbClusters`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-aurora`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createDbCluster

- **Signature**: `createDbCluster(request: DbClusters.CreateDbClusterRequest, options?: RequestOptions): ApiPromise<CreateDbClusterOutput, ApiError>`
- **Wire**: `POST /?Action=CreateDBCluster`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateDbClusterOutput`
- **Error**: `AmazonAuroraError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `DbClusters.CreateDbClusterRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `CreateDbClusterInput` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CreateDbClusterInput` | `createDbClusterInputSchema` | `src/models/create-db-cluster-input.ts` |
| `CreateDbClusterOutput` | `createDbClusterOutputSchema` | `src/models/create-db-cluster-output.ts` |

### deleteDbCluster

- **Signature**: `deleteDbCluster(request: DbClusters.DeleteDbClusterRequest, options?: RequestOptions): ApiPromise<DeleteDbClusterOutput, ApiError>`
- **Wire**: `POST /?Action=DeleteDBCluster`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteDbClusterOutput`
- **Error**: `AmazonAuroraError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `DbClusters.DeleteDbClusterRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `DeleteDbClusterInput` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteDbClusterInput` | `deleteDbClusterInputSchema` | `src/models/delete-db-cluster-input.ts` |
| `DeleteDbClusterOutput` | `deleteDbClusterOutputSchema` | `src/models/delete-db-cluster-output.ts` |

### describeDbClusters

- **Signature**: `describeDbClusters(request: DbClusters.DescribeDbClustersRequest, options?: RequestOptions): ApiPromise<DescribeDbClustersOutput, ApiError>`
- **Wire**: `POST /?Action=DescribeDBClusters`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DescribeDbClustersOutput`
- **Error**: `AmazonAuroraError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `DbClusters.DescribeDbClustersRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `DescribeDbClustersInput` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeDbClustersInput` | `describeDbClustersInputSchema` | `src/models/describe-db-clusters-input.ts` |
| `DescribeDbClustersOutput` | `describeDbClustersOutputSchema` | `src/models/describe-db-clusters-output.ts` |

### modifyDbCluster

- **Signature**: `modifyDbCluster(request: DbClusters.ModifyDbClusterRequest, options?: RequestOptions): ApiPromise<ModifyDbClusterOutput, ApiError>`
- **Wire**: `POST /?Action=ModifyDBCluster`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ModifyDbClusterOutput`
- **Error**: `AmazonAuroraError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `DbClusters.ModifyDbClusterRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ModifyDbClusterInput` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ModifyDbClusterInput` | `modifyDbClusterInputSchema` | `src/models/modify-db-cluster-input.ts` |
| `ModifyDbClusterOutput` | `modifyDbClusterOutputSchema` | `src/models/modify-db-cluster-output.ts` |

### rebootDbCluster

- **Signature**: `rebootDbCluster(request: DbClusters.RebootDbClusterRequest, options?: RequestOptions): ApiPromise<RebootDbClusterOutput, ApiError>`
- **Wire**: `POST /?Action=RebootDBCluster`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `RebootDbClusterOutput`
- **Error**: `AmazonAuroraError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `DbClusters.RebootDbClusterRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `RebootDbClusterInput` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `RebootDbClusterInput` | `rebootDbClusterInputSchema` | `src/models/reboot-db-cluster-input.ts` |
| `RebootDbClusterOutput` | `rebootDbClusterOutputSchema` | `src/models/reboot-db-cluster-output.ts` |

### restoreDbClusterFromSnapshot

- **Signature**: `restoreDbClusterFromSnapshot(request: DbClusters.RestoreDbClusterFromSnapshotRequest, options?: RequestOptions): ApiPromise<RestoreDbClusterFromSnapshotOutput, ApiError>`
- **Wire**: `POST /?Action=RestoreDBClusterFromSnapshot`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `RestoreDbClusterFromSnapshotOutput`
- **Error**: `AmazonAuroraError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `DbClusters.RestoreDbClusterFromSnapshotRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `RestoreDbClusterFromSnapshotInput` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `RestoreDbClusterFromSnapshotInput` | `restoreDbClusterFromSnapshotInputSchema` | `src/models/restore-db-cluster-from-snapshot-input.ts` |
| `RestoreDbClusterFromSnapshotOutput` | `restoreDbClusterFromSnapshotOutputSchema` | `src/models/restore-db-cluster-from-snapshot-output.ts` |

### startDbCluster

- **Signature**: `startDbCluster(request: DbClusters.StartDbClusterRequest, options?: RequestOptions): ApiPromise<StartDbClusterOutput, ApiError>`
- **Wire**: `POST /?Action=StartDBCluster`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StartDbClusterOutput`
- **Error**: `AmazonAuroraError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `DbClusters.StartDbClusterRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `StartDbClusterInput` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `StartDbClusterInput` | `startDbClusterInputSchema` | `src/models/start-db-cluster-input.ts` |
| `StartDbClusterOutput` | `startDbClusterOutputSchema` | `src/models/start-db-cluster-output.ts` |

### stopDbCluster

- **Signature**: `stopDbCluster(request: DbClusters.StopDbClusterRequest, options?: RequestOptions): ApiPromise<StopDbClusterOutput, ApiError>`
- **Wire**: `POST /?Action=StopDBCluster`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StopDbClusterOutput`
- **Error**: `AmazonAuroraError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `DbClusters.StopDbClusterRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `StopDbClusterInput` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `StopDbClusterInput` | `stopDbClusterInputSchema` | `src/models/stop-db-cluster-input.ts` |
| `StopDbClusterOutput` | `stopDbClusterOutputSchema` | `src/models/stop-db-cluster-output.ts` |

