<!-- Generated file — do not edit; regenerated with the SDK. -->

# DbInstances — operations

Accessor: `client.dbInstances` · Source: `src/resources/db-instances.ts` · 3 operations · Request types: namespace `DbInstances`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-aurora`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createDbInstance

- **Signature**: `createDbInstance(request: DbInstances.CreateDbInstanceRequest, options?: RequestOptions): ApiPromise<CreateDbInstanceOutput, ApiError>`
- **Wire**: `POST /?Action=CreateDBInstance`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateDbInstanceOutput`
- **Error**: `AmazonAuroraError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `DbInstances.CreateDbInstanceRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `CreateDbInstanceInput` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CreateDbInstanceInput` | `createDbInstanceInputSchema` | `src/models/create-db-instance-input.ts` |
| `CreateDbInstanceOutput` | `createDbInstanceOutputSchema` | `src/models/create-db-instance-output.ts` |

### deleteDbInstance

- **Signature**: `deleteDbInstance(request: DbInstances.DeleteDbInstanceRequest, options?: RequestOptions): ApiPromise<DeleteDbInstanceOutput, ApiError>`
- **Wire**: `POST /?Action=DeleteDBInstance`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteDbInstanceOutput`
- **Error**: `AmazonAuroraError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `DbInstances.DeleteDbInstanceRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `DeleteDbInstanceInput` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteDbInstanceInput` | `deleteDbInstanceInputSchema` | `src/models/delete-db-instance-input.ts` |
| `DeleteDbInstanceOutput` | `deleteDbInstanceOutputSchema` | `src/models/delete-db-instance-output.ts` |

### describeDbInstances

- **Signature**: `describeDbInstances(request: DbInstances.DescribeDbInstancesRequest, options?: RequestOptions): ApiPromise<DescribeDbInstancesOutput, ApiError>`
- **Wire**: `POST /?Action=DescribeDBInstances`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DescribeDbInstancesOutput`
- **Error**: `AmazonAuroraError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `DbInstances.DescribeDbInstancesRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `DescribeDbInstancesInput` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeDbInstancesInput` | `describeDbInstancesInputSchema` | `src/models/describe-db-instances-input.ts` |
| `DescribeDbInstancesOutput` | `describeDbInstancesOutputSchema` | `src/models/describe-db-instances-output.ts` |

