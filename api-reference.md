# Reference

> Source: [AmazonAuroraClient](src/client.ts)

## DbClusterEndpoints

> Source: [DbClusterEndpoints](src/resources/db-cluster-endpoints.ts)

<details>
<summary><code>createDbClusterEndpoint(request: DbClusterEndpoints.CreateDbClusterEndpointRequest, options?: RequestOptions): ApiPromise&lt;CreateDbClusterEndpointOutput, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new custom endpoint and associates it with an Amazon Aurora DB cluster.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.dbClusterEndpoints.createDbClusterEndpoint({
    body: {
      dbClusterIdentifier: "my-aurora-cluster",
      dbClusterEndpointIdentifier: "my-custom-endpoint",
      endpointType: EndpointType.Reader,
      staticMembers: ["my-aurora-instance-1"],
    },
  });
  // TODO: Handle 'response' of type CreateDbClusterEndpointOutput
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dbClusterEndpoints
  .createDbClusterEndpoint({
    body: {
      dbClusterIdentifier: "my-aurora-cluster",
      dbClusterEndpointIdentifier: "my-custom-endpoint",
      endpointType: EndpointType.Reader,
      staticMembers: ["my-aurora-instance-1"],
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateDbClusterEndpointOutput
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[CreateDbClusterEndpointInput](src/models/create-db-cluster-endpoint-input.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dbClusterEndpoints.createDbClusterEndpoint(request)`

- **OnSuccess**: <code>[CreateDbClusterEndpointOutput](src/models/create-db-cluster-endpoint-output.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.dbClusterEndpoints.createDbClusterEndpoint(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateDbClusterEndpointOutput, ApiError&gt;</code>, with `result.value` of type <code>[CreateDbClusterEndpointOutput](src/models/create-db-cluster-endpoint-output.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AmazonAuroraError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeDbClusterEndpoints(request: DbClusterEndpoints.DescribeDbClusterEndpointsRequest, options?: RequestOptions): ApiPromise&lt;DescribeDbClusterEndpointsOutput, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about endpoints for an Amazon Aurora DB cluster.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.dbClusterEndpoints.describeDbClusterEndpoints({
    body: { dbClusterIdentifier: "my-aurora-cluster", maxRecords: 20 },
  });
  // TODO: Handle 'response' of type DescribeDbClusterEndpointsOutput
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dbClusterEndpoints
  .describeDbClusterEndpoints({ body: { dbClusterIdentifier: "my-aurora-cluster", maxRecords: 20 } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeDbClusterEndpointsOutput
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[DescribeDbClusterEndpointsInput](src/models/describe-db-cluster-endpoints-input.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dbClusterEndpoints.describeDbClusterEndpoints(request)`

- **OnSuccess**: <code>[DescribeDbClusterEndpointsOutput](src/models/describe-db-cluster-endpoints-output.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.dbClusterEndpoints.describeDbClusterEndpoints(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeDbClusterEndpointsOutput, ApiError&gt;</code>, with `result.value` of type <code>[DescribeDbClusterEndpointsOutput](src/models/describe-db-cluster-endpoints-output.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AmazonAuroraError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## DbClusterParameterGroups

> Source: [DbClusterParameterGroups](src/resources/db-cluster-parameter-groups.ts)

<details>
<summary><code>createDbClusterParameterGroup(request: DbClusterParameterGroups.CreateDbClusterParameterGroupRequest, options?: RequestOptions): ApiPromise&lt;CreateDbClusterParameterGroupOutput, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new DB cluster parameter group. Parameters in a DB cluster parameter group apply to all of the instances in a DB cluster.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.dbClusterParameterGroups.createDbClusterParameterGroup({
    body: {
      dbClusterParameterGroupName: "my-aurora-pg-params",
      dbParameterGroupFamily: "aurora-postgresql15",
      description: "Custom parameter group for Aurora PostgreSQL",
    },
  });
  // TODO: Handle 'response' of type CreateDbClusterParameterGroupOutput
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dbClusterParameterGroups
  .createDbClusterParameterGroup({
    body: {
      dbClusterParameterGroupName: "my-aurora-pg-params",
      dbParameterGroupFamily: "aurora-postgresql15",
      description: "Custom parameter group for Aurora PostgreSQL",
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateDbClusterParameterGroupOutput
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[CreateDbClusterParameterGroupInput](src/models/create-db-cluster-parameter-group-input.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dbClusterParameterGroups.createDbClusterParameterGroup(request)`

- **OnSuccess**: <code>[CreateDbClusterParameterGroupOutput](src/models/create-db-cluster-parameter-group-output.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.dbClusterParameterGroups.createDbClusterParameterGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateDbClusterParameterGroupOutput, ApiError&gt;</code>, with `result.value` of type <code>[CreateDbClusterParameterGroupOutput](src/models/create-db-cluster-parameter-group-output.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AmazonAuroraError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeDbClusterParameterGroups(request: DbClusterParameterGroups.DescribeDbClusterParameterGroupsRequest, options?: RequestOptions): ApiPromise&lt;DescribeDbClusterParameterGroupsOutput, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of DBClusterParameterGroup descriptions.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.dbClusterParameterGroups.describeDbClusterParameterGroups({
    body: { maxRecords: 20 },
  });
  // TODO: Handle 'response' of type DescribeDbClusterParameterGroupsOutput
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dbClusterParameterGroups
  .describeDbClusterParameterGroups({ body: { maxRecords: 20 } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeDbClusterParameterGroupsOutput
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[DescribeDbClusterParameterGroupsInput](src/models/describe-db-cluster-parameter-groups-input.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dbClusterParameterGroups.describeDbClusterParameterGroups(request)`

- **OnSuccess**: <code>[DescribeDbClusterParameterGroupsOutput](src/models/describe-db-cluster-parameter-groups-output.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.dbClusterParameterGroups.describeDbClusterParameterGroups(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeDbClusterParameterGroupsOutput, ApiError&gt;</code>, with `result.value` of type <code>[DescribeDbClusterParameterGroupsOutput](src/models/describe-db-cluster-parameter-groups-output.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AmazonAuroraError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## DbClusterSnapshots

> Source: [DbClusterSnapshots](src/resources/db-cluster-snapshots.ts)

<details>
<summary><code>createDbClusterSnapshot(request: DbClusterSnapshots.CreateDbClusterSnapshotRequest, options?: RequestOptions): ApiPromise&lt;CreateDbClusterSnapshotOutput, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a snapshot of a DB cluster.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.dbClusterSnapshots.createDbClusterSnapshot({
    body: {
      dbClusterSnapshotIdentifier: "my-cluster-snapshot",
      dbClusterIdentifier: "my-aurora-cluster",
      tags: [{ key: "Purpose", value: "Backup" }],
    },
  });
  // TODO: Handle 'response' of type CreateDbClusterSnapshotOutput
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dbClusterSnapshots
  .createDbClusterSnapshot({
    body: {
      dbClusterSnapshotIdentifier: "my-cluster-snapshot",
      dbClusterIdentifier: "my-aurora-cluster",
      tags: [{ key: "Purpose", value: "Backup" }],
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateDbClusterSnapshotOutput
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[CreateDbClusterSnapshotInput](src/models/create-db-cluster-snapshot-input.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dbClusterSnapshots.createDbClusterSnapshot(request)`

- **OnSuccess**: <code>[CreateDbClusterSnapshotOutput](src/models/create-db-cluster-snapshot-output.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.dbClusterSnapshots.createDbClusterSnapshot(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateDbClusterSnapshotOutput, ApiError&gt;</code>, with `result.value` of type <code>[CreateDbClusterSnapshotOutput](src/models/create-db-cluster-snapshot-output.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AmazonAuroraError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteDbClusterSnapshot(request: DbClusterSnapshots.DeleteDbClusterSnapshotRequest, options?: RequestOptions): ApiPromise&lt;DeleteDbClusterSnapshotOutput, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a DB cluster snapshot. If the snapshot is being copied, the copy operation is terminated.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.dbClusterSnapshots.deleteDbClusterSnapshot({
    body: { dbClusterSnapshotIdentifier: "my-cluster-snapshot" },
  });
  // TODO: Handle 'response' of type DeleteDbClusterSnapshotOutput
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dbClusterSnapshots
  .deleteDbClusterSnapshot({ body: { dbClusterSnapshotIdentifier: "my-cluster-snapshot" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteDbClusterSnapshotOutput
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[DeleteDbClusterSnapshotInput](src/models/delete-db-cluster-snapshot-input.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dbClusterSnapshots.deleteDbClusterSnapshot(request)`

- **OnSuccess**: <code>[DeleteDbClusterSnapshotOutput](src/models/delete-db-cluster-snapshot-output.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.dbClusterSnapshots.deleteDbClusterSnapshot(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteDbClusterSnapshotOutput, ApiError&gt;</code>, with `result.value` of type <code>[DeleteDbClusterSnapshotOutput](src/models/delete-db-cluster-snapshot-output.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AmazonAuroraError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeDbClusterSnapshots(request: DbClusterSnapshots.DescribeDbClusterSnapshotsRequest, options?: RequestOptions): ApiPromise&lt;DescribeDbClusterSnapshotsOutput, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about DB cluster snapshots.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.dbClusterSnapshots.describeDbClusterSnapshots({
    body: { dbClusterIdentifier: "my-aurora-cluster", maxRecords: 20 },
  });
  // TODO: Handle 'response' of type DescribeDbClusterSnapshotsOutput
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dbClusterSnapshots
  .describeDbClusterSnapshots({ body: { dbClusterIdentifier: "my-aurora-cluster", maxRecords: 20 } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeDbClusterSnapshotsOutput
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[DescribeDbClusterSnapshotsInput](src/models/describe-db-cluster-snapshots-input.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dbClusterSnapshots.describeDbClusterSnapshots(request)`

- **OnSuccess**: <code>[DescribeDbClusterSnapshotsOutput](src/models/describe-db-cluster-snapshots-output.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.dbClusterSnapshots.describeDbClusterSnapshots(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeDbClusterSnapshotsOutput, ApiError&gt;</code>, with `result.value` of type <code>[DescribeDbClusterSnapshotsOutput](src/models/describe-db-cluster-snapshots-output.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AmazonAuroraError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## DbClusters

> Source: [DbClusters](src/resources/db-clusters.ts)

<details>
<summary><code>createDbCluster(request: DbClusters.CreateDbClusterRequest, options?: RequestOptions): ApiPromise&lt;CreateDbClusterOutput, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new Amazon Aurora DB cluster. You can use the ReplicationSourceIdentifier parameter to create an Amazon Aurora DB cluster as a read replica of another DB cluster.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.dbClusters.createDbCluster({
    body: {
      dbClusterIdentifier: "my-aurora-cluster",
      engine: Engine.AuroraPostgresql,
      engineVersion: "15.3",
      masterUsername: "admin",
      masterUserPassword: "MyPassword123!",
      databaseName: "mydb",
      dbSubnetGroupName: "my-subnet-group",
      vpcSecurityGroupIds: ["sg-12345678"],
      backupRetentionPeriod: 7,
      tags: [{ key: "Environment", value: "Production" }],
    },
  });
  // TODO: Handle 'response' of type CreateDbClusterOutput
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dbClusters
  .createDbCluster({
    body: {
      dbClusterIdentifier: "my-aurora-cluster",
      engine: Engine.AuroraPostgresql,
      engineVersion: "15.3",
      masterUsername: "admin",
      masterUserPassword: "MyPassword123!",
      databaseName: "mydb",
      dbSubnetGroupName: "my-subnet-group",
      vpcSecurityGroupIds: ["sg-12345678"],
      backupRetentionPeriod: 7,
      tags: [{ key: "Environment", value: "Production" }],
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateDbClusterOutput
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[CreateDbClusterInput](src/models/create-db-cluster-input.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dbClusters.createDbCluster(request)`

- **OnSuccess**: <code>[CreateDbClusterOutput](src/models/create-db-cluster-output.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.dbClusters.createDbCluster(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateDbClusterOutput, ApiError&gt;</code>, with `result.value` of type <code>[CreateDbClusterOutput](src/models/create-db-cluster-output.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AmazonAuroraError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteDbCluster(request: DbClusters.DeleteDbClusterRequest, options?: RequestOptions): ApiPromise&lt;DeleteDbClusterOutput, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a previously provisioned DB cluster. When you delete a DB cluster, all automated backups for that DB cluster are deleted and can't be recovered.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.dbClusters.deleteDbCluster({
    body: { dbClusterIdentifier: "my-aurora-cluster", skipFinalSnapshot: true },
  });
  // TODO: Handle 'response' of type DeleteDbClusterOutput
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dbClusters
  .deleteDbCluster({ body: { dbClusterIdentifier: "my-aurora-cluster", skipFinalSnapshot: true } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteDbClusterOutput
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[DeleteDbClusterInput](src/models/delete-db-cluster-input.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dbClusters.deleteDbCluster(request)`

- **OnSuccess**: <code>[DeleteDbClusterOutput](src/models/delete-db-cluster-output.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.dbClusters.deleteDbCluster(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteDbClusterOutput, ApiError&gt;</code>, with `result.value` of type <code>[DeleteDbClusterOutput](src/models/delete-db-cluster-output.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AmazonAuroraError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeDbClusters(request: DbClusters.DescribeDbClustersRequest, options?: RequestOptions): ApiPromise&lt;DescribeDbClustersOutput, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about provisioned Amazon Aurora DB clusters.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.dbClusters.describeDbClusters({ body: { maxRecords: 20 } });
  // TODO: Handle 'response' of type DescribeDbClustersOutput
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dbClusters.describeDbClusters({ body: { maxRecords: 20 } }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeDbClustersOutput
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[DescribeDbClustersInput](src/models/describe-db-clusters-input.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dbClusters.describeDbClusters(request)`

- **OnSuccess**: <code>[DescribeDbClustersOutput](src/models/describe-db-clusters-output.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.dbClusters.describeDbClusters(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeDbClustersOutput, ApiError&gt;</code>, with `result.value` of type <code>[DescribeDbClustersOutput](src/models/describe-db-clusters-output.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AmazonAuroraError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>modifyDbCluster(request: DbClusters.ModifyDbClusterRequest, options?: RequestOptions): ApiPromise&lt;ModifyDbClusterOutput, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Modifies settings for a DB cluster. You can change one or more database configuration parameters by specifying these parameters and the new values in the request.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.dbClusters.modifyDbCluster({
    body: { dbClusterIdentifier: "my-aurora-cluster", backupRetentionPeriod: 14, applyImmediately: true },
  });
  // TODO: Handle 'response' of type ModifyDbClusterOutput
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dbClusters
  .modifyDbCluster({
    body: { dbClusterIdentifier: "my-aurora-cluster", backupRetentionPeriod: 14, applyImmediately: true },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ModifyDbClusterOutput
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[ModifyDbClusterInput](src/models/modify-db-cluster-input.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dbClusters.modifyDbCluster(request)`

- **OnSuccess**: <code>[ModifyDbClusterOutput](src/models/modify-db-cluster-output.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.dbClusters.modifyDbCluster(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ModifyDbClusterOutput, ApiError&gt;</code>, with `result.value` of type <code>[ModifyDbClusterOutput](src/models/modify-db-cluster-output.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AmazonAuroraError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>rebootDbCluster(request: DbClusters.RebootDbClusterRequest, options?: RequestOptions): ApiPromise&lt;RebootDbClusterOutput, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Reboots an Amazon Aurora DB cluster.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.dbClusters.rebootDbCluster({
    body: { dbClusterIdentifier: "my-aurora-cluster" },
  });
  // TODO: Handle 'response' of type RebootDbClusterOutput
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dbClusters
  .rebootDbCluster({ body: { dbClusterIdentifier: "my-aurora-cluster" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type RebootDbClusterOutput
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[RebootDbClusterInput](src/models/reboot-db-cluster-input.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dbClusters.rebootDbCluster(request)`

- **OnSuccess**: <code>[RebootDbClusterOutput](src/models/reboot-db-cluster-output.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.dbClusters.rebootDbCluster(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;RebootDbClusterOutput, ApiError&gt;</code>, with `result.value` of type <code>[RebootDbClusterOutput](src/models/reboot-db-cluster-output.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AmazonAuroraError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>restoreDbClusterFromSnapshot(request: DbClusters.RestoreDbClusterFromSnapshotRequest, options?: RequestOptions): ApiPromise&lt;RestoreDbClusterFromSnapshotOutput, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new DB cluster from a DB snapshot or DB cluster snapshot.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.dbClusters.restoreDbClusterFromSnapshot({
    body: {
      dbClusterIdentifier: "my-restored-cluster",
      snapshotIdentifier: "my-cluster-snapshot",
      engine: "aurora-postgresql",
    },
  });
  // TODO: Handle 'response' of type RestoreDbClusterFromSnapshotOutput
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dbClusters
  .restoreDbClusterFromSnapshot({
    body: {
      dbClusterIdentifier: "my-restored-cluster",
      snapshotIdentifier: "my-cluster-snapshot",
      engine: "aurora-postgresql",
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type RestoreDbClusterFromSnapshotOutput
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[RestoreDbClusterFromSnapshotInput](src/models/restore-db-cluster-from-snapshot-input.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dbClusters.restoreDbClusterFromSnapshot(request)`

- **OnSuccess**: <code>[RestoreDbClusterFromSnapshotOutput](src/models/restore-db-cluster-from-snapshot-output.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.dbClusters.restoreDbClusterFromSnapshot(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;RestoreDbClusterFromSnapshotOutput, ApiError&gt;</code>, with `result.value` of type <code>[RestoreDbClusterFromSnapshotOutput](src/models/restore-db-cluster-from-snapshot-output.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AmazonAuroraError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startDbCluster(request: DbClusters.StartDbClusterRequest, options?: RequestOptions): ApiPromise&lt;StartDbClusterOutput, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Starts an Amazon Aurora DB cluster that was stopped using the StopDBCluster action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.dbClusters.startDbCluster({
    body: { dbClusterIdentifier: "my-aurora-cluster" },
  });
  // TODO: Handle 'response' of type StartDbClusterOutput
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dbClusters
  .startDbCluster({ body: { dbClusterIdentifier: "my-aurora-cluster" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StartDbClusterOutput
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[StartDbClusterInput](src/models/start-db-cluster-input.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dbClusters.startDbCluster(request)`

- **OnSuccess**: <code>[StartDbClusterOutput](src/models/start-db-cluster-output.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.dbClusters.startDbCluster(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StartDbClusterOutput, ApiError&gt;</code>, with `result.value` of type <code>[StartDbClusterOutput](src/models/start-db-cluster-output.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AmazonAuroraError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>stopDbCluster(request: DbClusters.StopDbClusterRequest, options?: RequestOptions): ApiPromise&lt;StopDbClusterOutput, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Stops an Amazon Aurora DB cluster. When you stop a DB cluster, Amazon RDS retains the DB cluster's metadata, including its endpoints and DB parameter groups.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.dbClusters.stopDbCluster({
    body: { dbClusterIdentifier: "my-aurora-cluster" },
  });
  // TODO: Handle 'response' of type StopDbClusterOutput
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dbClusters
  .stopDbCluster({ body: { dbClusterIdentifier: "my-aurora-cluster" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StopDbClusterOutput
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[StopDbClusterInput](src/models/stop-db-cluster-input.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dbClusters.stopDbCluster(request)`

- **OnSuccess**: <code>[StopDbClusterOutput](src/models/stop-db-cluster-output.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.dbClusters.stopDbCluster(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StopDbClusterOutput, ApiError&gt;</code>, with `result.value` of type <code>[StopDbClusterOutput](src/models/stop-db-cluster-output.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AmazonAuroraError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## DbInstances

> Source: [DbInstances](src/resources/db-instances.ts)

<details>
<summary><code>createDbInstance(request: DbInstances.CreateDbInstanceRequest, options?: RequestOptions): ApiPromise&lt;CreateDbInstanceOutput, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new DB instance. DB instances are the compute and memory capacity of an Aurora DB cluster.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.dbInstances.createDbInstance({
    body: {
      dbInstanceIdentifier: "my-aurora-instance",
      dbInstanceClass: "db.r6g.large",
      engine: Engine.AuroraPostgresql,
      dbClusterIdentifier: "my-aurora-cluster",
    },
  });
  // TODO: Handle 'response' of type CreateDbInstanceOutput
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dbInstances
  .createDbInstance({
    body: {
      dbInstanceIdentifier: "my-aurora-instance",
      dbInstanceClass: "db.r6g.large",
      engine: Engine.AuroraPostgresql,
      dbClusterIdentifier: "my-aurora-cluster",
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateDbInstanceOutput
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[CreateDbInstanceInput](src/models/create-db-instance-input.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dbInstances.createDbInstance(request)`

- **OnSuccess**: <code>[CreateDbInstanceOutput](src/models/create-db-instance-output.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.dbInstances.createDbInstance(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateDbInstanceOutput, ApiError&gt;</code>, with `result.value` of type <code>[CreateDbInstanceOutput](src/models/create-db-instance-output.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AmazonAuroraError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteDbInstance(request: DbInstances.DeleteDbInstanceRequest, options?: RequestOptions): ApiPromise&lt;DeleteDbInstanceOutput, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a previously provisioned DB instance.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.dbInstances.deleteDbInstance({
    body: { dbInstanceIdentifier: "my-aurora-instance" },
  });
  // TODO: Handle 'response' of type DeleteDbInstanceOutput
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dbInstances
  .deleteDbInstance({ body: { dbInstanceIdentifier: "my-aurora-instance" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteDbInstanceOutput
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[DeleteDbInstanceInput](src/models/delete-db-instance-input.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dbInstances.deleteDbInstance(request)`

- **OnSuccess**: <code>[DeleteDbInstanceOutput](src/models/delete-db-instance-output.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.dbInstances.deleteDbInstance(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteDbInstanceOutput, ApiError&gt;</code>, with `result.value` of type <code>[DeleteDbInstanceOutput](src/models/delete-db-instance-output.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AmazonAuroraError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeDbInstances(request: DbInstances.DescribeDbInstancesRequest, options?: RequestOptions): ApiPromise&lt;DescribeDbInstancesOutput, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about provisioned RDS instances associated with Aurora clusters.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.dbInstances.describeDbInstances({ body: { maxRecords: 20 } });
  // TODO: Handle 'response' of type DescribeDbInstancesOutput
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dbInstances.describeDbInstances({ body: { maxRecords: 20 } }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeDbInstancesOutput
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[DescribeDbInstancesInput](src/models/describe-db-instances-input.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dbInstances.describeDbInstances(request)`

- **OnSuccess**: <code>[DescribeDbInstancesOutput](src/models/describe-db-instances-output.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.dbInstances.describeDbInstances(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeDbInstancesOutput, ApiError&gt;</code>, with `result.value` of type <code>[DescribeDbInstancesOutput](src/models/describe-db-instances-output.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AmazonAuroraError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## GlobalClusters

> Source: [GlobalClusters](src/resources/global-clusters.ts)

<details>
<summary><code>createGlobalCluster(request: GlobalClusters.CreateGlobalClusterRequest, options?: RequestOptions): ApiPromise&lt;CreateGlobalClusterOutput, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an Aurora global database spread across multiple Amazon Web Services Regions.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.globalClusters.createGlobalCluster({
    body: {
      globalClusterIdentifier: "my-global-cluster",
      sourceDbClusterIdentifier: "arn:aws:rds:us-east-1:123456789012:cluster:my-aurora-cluster",
    },
  });
  // TODO: Handle 'response' of type CreateGlobalClusterOutput
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.globalClusters
  .createGlobalCluster({
    body: {
      globalClusterIdentifier: "my-global-cluster",
      sourceDbClusterIdentifier: "arn:aws:rds:us-east-1:123456789012:cluster:my-aurora-cluster",
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateGlobalClusterOutput
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[CreateGlobalClusterInput](src/models/create-global-cluster-input.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.globalClusters.createGlobalCluster(request)`

- **OnSuccess**: <code>[CreateGlobalClusterOutput](src/models/create-global-cluster-output.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.globalClusters.createGlobalCluster(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateGlobalClusterOutput, ApiError&gt;</code>, with `result.value` of type <code>[CreateGlobalClusterOutput](src/models/create-global-cluster-output.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AmazonAuroraError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteGlobalCluster(request: GlobalClusters.DeleteGlobalClusterRequest, options?: RequestOptions): ApiPromise&lt;DeleteGlobalClusterOutput, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a global database cluster. The primary and secondary clusters must already be detached or deleted before attempting to delete a global cluster.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.globalClusters.deleteGlobalCluster({
    body: { globalClusterIdentifier: "my-global-cluster" },
  });
  // TODO: Handle 'response' of type DeleteGlobalClusterOutput
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.globalClusters
  .deleteGlobalCluster({ body: { globalClusterIdentifier: "my-global-cluster" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteGlobalClusterOutput
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[DeleteGlobalClusterInput](src/models/delete-global-cluster-input.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.globalClusters.deleteGlobalCluster(request)`

- **OnSuccess**: <code>[DeleteGlobalClusterOutput](src/models/delete-global-cluster-output.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.globalClusters.deleteGlobalCluster(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteGlobalClusterOutput, ApiError&gt;</code>, with `result.value` of type <code>[DeleteGlobalClusterOutput](src/models/delete-global-cluster-output.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AmazonAuroraError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeGlobalClusters(request: GlobalClusters.DescribeGlobalClustersRequest, options?: RequestOptions): ApiPromise&lt;DescribeGlobalClustersOutput, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about Aurora global database clusters.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.globalClusters.describeGlobalClusters({ body: { maxRecords: 20 } });
  // TODO: Handle 'response' of type DescribeGlobalClustersOutput
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.globalClusters.describeGlobalClusters({ body: { maxRecords: 20 } }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeGlobalClustersOutput
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[DescribeGlobalClustersInput](src/models/describe-global-clusters-input.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.globalClusters.describeGlobalClusters(request)`

- **OnSuccess**: <code>[DescribeGlobalClustersOutput](src/models/describe-global-clusters-output.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.globalClusters.describeGlobalClusters(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeGlobalClustersOutput, ApiError&gt;</code>, with `result.value` of type <code>[DescribeGlobalClustersOutput](src/models/describe-global-clusters-output.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AmazonAuroraError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

