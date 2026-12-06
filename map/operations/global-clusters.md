<!-- Generated file — do not edit; regenerated with the SDK. -->

# GlobalClusters — operations

Accessor: `client.globalClusters` · Source: `src/resources/global-clusters.ts` · 3 operations · Request types: namespace `GlobalClusters`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-aurora`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createGlobalCluster

- **Signature**: `createGlobalCluster(request: GlobalClusters.CreateGlobalClusterRequest, options?: RequestOptions): ApiPromise<CreateGlobalClusterOutput, ApiError>`
- **Wire**: `POST /?Action=CreateGlobalCluster`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateGlobalClusterOutput`
- **Error**: `AmazonAuroraError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `GlobalClusters.CreateGlobalClusterRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `CreateGlobalClusterInput` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CreateGlobalClusterInput` | `createGlobalClusterInputSchema` | `src/models/create-global-cluster-input.ts` |
| `CreateGlobalClusterOutput` | `createGlobalClusterOutputSchema` | `src/models/create-global-cluster-output.ts` |

### deleteGlobalCluster

- **Signature**: `deleteGlobalCluster(request: GlobalClusters.DeleteGlobalClusterRequest, options?: RequestOptions): ApiPromise<DeleteGlobalClusterOutput, ApiError>`
- **Wire**: `POST /?Action=DeleteGlobalCluster`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteGlobalClusterOutput`
- **Error**: `AmazonAuroraError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `GlobalClusters.DeleteGlobalClusterRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `DeleteGlobalClusterInput` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteGlobalClusterInput` | `deleteGlobalClusterInputSchema` | `src/models/delete-global-cluster-input.ts` |
| `DeleteGlobalClusterOutput` | `deleteGlobalClusterOutputSchema` | `src/models/delete-global-cluster-output.ts` |

### describeGlobalClusters

- **Signature**: `describeGlobalClusters(request: GlobalClusters.DescribeGlobalClustersRequest, options?: RequestOptions): ApiPromise<DescribeGlobalClustersOutput, ApiError>`
- **Wire**: `POST /?Action=DescribeGlobalClusters`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DescribeGlobalClustersOutput`
- **Error**: `AmazonAuroraError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `GlobalClusters.DescribeGlobalClustersRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `DescribeGlobalClustersInput` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeGlobalClustersInput` | `describeGlobalClustersInputSchema` | `src/models/describe-global-clusters-input.ts` |
| `DescribeGlobalClustersOutput` | `describeGlobalClustersOutputSchema` | `src/models/describe-global-clusters-output.ts` |

