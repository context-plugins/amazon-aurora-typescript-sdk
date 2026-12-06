<!-- Generated file — do not edit; regenerated with the SDK. -->

# DbClusterSnapshots — operations

Accessor: `client.dbClusterSnapshots` · Source: `src/resources/db-cluster-snapshots.ts` · 3 operations · Request types: namespace `DbClusterSnapshots`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-aurora`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createDbClusterSnapshot

- **Signature**: `createDbClusterSnapshot(request: DbClusterSnapshots.CreateDbClusterSnapshotRequest, options?: RequestOptions): ApiPromise<CreateDbClusterSnapshotOutput, ApiError>`
- **Wire**: `POST /?Action=CreateDBClusterSnapshot`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateDbClusterSnapshotOutput`
- **Error**: `AmazonAuroraError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `DbClusterSnapshots.CreateDbClusterSnapshotRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `CreateDbClusterSnapshotInput` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CreateDbClusterSnapshotInput` | `createDbClusterSnapshotInputSchema` | `src/models/create-db-cluster-snapshot-input.ts` |
| `CreateDbClusterSnapshotOutput` | `createDbClusterSnapshotOutputSchema` | `src/models/create-db-cluster-snapshot-output.ts` |

### deleteDbClusterSnapshot

- **Signature**: `deleteDbClusterSnapshot(request: DbClusterSnapshots.DeleteDbClusterSnapshotRequest, options?: RequestOptions): ApiPromise<DeleteDbClusterSnapshotOutput, ApiError>`
- **Wire**: `POST /?Action=DeleteDBClusterSnapshot`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteDbClusterSnapshotOutput`
- **Error**: `AmazonAuroraError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `DbClusterSnapshots.DeleteDbClusterSnapshotRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `DeleteDbClusterSnapshotInput` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteDbClusterSnapshotInput` | `deleteDbClusterSnapshotInputSchema` | `src/models/delete-db-cluster-snapshot-input.ts` |
| `DeleteDbClusterSnapshotOutput` | `deleteDbClusterSnapshotOutputSchema` | `src/models/delete-db-cluster-snapshot-output.ts` |

### describeDbClusterSnapshots

- **Signature**: `describeDbClusterSnapshots(request: DbClusterSnapshots.DescribeDbClusterSnapshotsRequest, options?: RequestOptions): ApiPromise<DescribeDbClusterSnapshotsOutput, ApiError>`
- **Wire**: `POST /?Action=DescribeDBClusterSnapshots`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DescribeDbClusterSnapshotsOutput`
- **Error**: `AmazonAuroraError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `DbClusterSnapshots.DescribeDbClusterSnapshotsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `DescribeDbClusterSnapshotsInput` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeDbClusterSnapshotsInput` | `describeDbClusterSnapshotsInputSchema` | `src/models/describe-db-cluster-snapshots-input.ts` |
| `DescribeDbClusterSnapshotsOutput` | `describeDbClusterSnapshotsOutputSchema` | `src/models/describe-db-cluster-snapshots-output.ts` |

