<!-- Generated file — do not edit; regenerated with the SDK. -->

# DbClusterEndpoints — operations

Accessor: `client.dbClusterEndpoints` · Source: `src/resources/db-cluster-endpoints.ts` · 2 operations · Request types: namespace `DbClusterEndpoints`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-aurora`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createDbClusterEndpoint

- **Signature**: `createDbClusterEndpoint(request: DbClusterEndpoints.CreateDbClusterEndpointRequest, options?: RequestOptions): ApiPromise<CreateDbClusterEndpointOutput, ApiError>`
- **Wire**: `POST /?Action=CreateDBClusterEndpoint`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateDbClusterEndpointOutput`
- **Error**: `AmazonAuroraError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `DbClusterEndpoints.CreateDbClusterEndpointRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `CreateDbClusterEndpointInput` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CreateDbClusterEndpointInput` | `createDbClusterEndpointInputSchema` | `src/models/create-db-cluster-endpoint-input.ts` |
| `CreateDbClusterEndpointOutput` | `createDbClusterEndpointOutputSchema` | `src/models/create-db-cluster-endpoint-output.ts` |

### describeDbClusterEndpoints

- **Signature**: `describeDbClusterEndpoints(request: DbClusterEndpoints.DescribeDbClusterEndpointsRequest, options?: RequestOptions): ApiPromise<DescribeDbClusterEndpointsOutput, ApiError>`
- **Wire**: `POST /?Action=DescribeDBClusterEndpoints`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DescribeDbClusterEndpointsOutput`
- **Error**: `AmazonAuroraError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `DbClusterEndpoints.DescribeDbClusterEndpointsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `DescribeDbClusterEndpointsInput` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeDbClusterEndpointsInput` | `describeDbClusterEndpointsInputSchema` | `src/models/describe-db-cluster-endpoints-input.ts` |
| `DescribeDbClusterEndpointsOutput` | `describeDbClusterEndpointsOutputSchema` | `src/models/describe-db-cluster-endpoints-output.ts` |

