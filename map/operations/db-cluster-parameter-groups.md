<!-- Generated file — do not edit; regenerated with the SDK. -->

# DbClusterParameterGroups — operations

Accessor: `client.dbClusterParameterGroups` · Source: `src/resources/db-cluster-parameter-groups.ts` · 2 operations · Request types: namespace `DbClusterParameterGroups`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-aurora`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createDbClusterParameterGroup

- **Signature**: `createDbClusterParameterGroup(request: DbClusterParameterGroups.CreateDbClusterParameterGroupRequest, options?: RequestOptions): ApiPromise<CreateDbClusterParameterGroupOutput, ApiError>`
- **Wire**: `POST /?Action=CreateDBClusterParameterGroup`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateDbClusterParameterGroupOutput`
- **Error**: `AmazonAuroraError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `DbClusterParameterGroups.CreateDbClusterParameterGroupRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `CreateDbClusterParameterGroupInput` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CreateDbClusterParameterGroupInput` | `createDbClusterParameterGroupInputSchema` | `src/models/create-db-cluster-parameter-group-input.ts` |
| `CreateDbClusterParameterGroupOutput` | `createDbClusterParameterGroupOutputSchema` | `src/models/create-db-cluster-parameter-group-output.ts` |

### describeDbClusterParameterGroups

- **Signature**: `describeDbClusterParameterGroups(request: DbClusterParameterGroups.DescribeDbClusterParameterGroupsRequest, options?: RequestOptions): ApiPromise<DescribeDbClusterParameterGroupsOutput, ApiError>`
- **Wire**: `POST /?Action=DescribeDBClusterParameterGroups`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DescribeDbClusterParameterGroupsOutput`
- **Error**: `AmazonAuroraError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `DbClusterParameterGroups.DescribeDbClusterParameterGroupsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `DescribeDbClusterParameterGroupsInput` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeDbClusterParameterGroupsInput` | `describeDbClusterParameterGroupsInputSchema` | `src/models/describe-db-cluster-parameter-groups-input.ts` |
| `DescribeDbClusterParameterGroupsOutput` | `describeDbClusterParameterGroupsOutputSchema` | `src/models/describe-db-cluster-parameter-groups-output.ts` |

