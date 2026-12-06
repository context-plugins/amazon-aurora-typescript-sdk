import { buildAuthSchemes, type AuthSchemes } from "./auth-schemes.js";
import type { ClientOptions } from "./client-options.js";
import { buildCoreClientOptions } from "./core/client-options.js";
import { RawClient } from "./core/raw-client.js";
import * as host from "./core/runtime-environment.js";
import * as s from "./core/validation/index.js";
import { DbClusterEndpoints } from "./resources/db-cluster-endpoints.js";
import { DbClusterParameterGroups } from "./resources/db-cluster-parameter-groups.js";
import { DbClusterSnapshots } from "./resources/db-cluster-snapshots.js";
import { DbClusters } from "./resources/db-clusters.js";
import { DbInstances } from "./resources/db-instances.js";
import { GlobalClusters } from "./resources/global-clusters.js";
import { buildServers, type Servers } from "./servers.js";

/**
 * Amazon Aurora is a MySQL and PostgreSQL-compatible relational database built for the cloud that
 * combines the performance and availability of traditional enterprise databases with the simplicity
 * and cost-effectiveness of open source databases. The Aurora API is accessed through the Amazon
 * RDS API.
 */
export class AmazonAuroraClient {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;
  #dbClusterEndpoints?: DbClusterEndpoints;
  #dbClusterParameterGroups?: DbClusterParameterGroups;
  #dbClusterSnapshots?: DbClusterSnapshots;
  #dbClusters?: DbClusters;
  #dbInstances?: DbInstances;
  #globalClusters?: GlobalClusters;

  constructor(options: ClientOptions = {}) {
    this.#rawClient = new RawClient({
      ...buildCoreClientOptions(options, "AMAZON_AURORA_LOG"),
      defaultHeaders: [
        { name: "User-Agent", value: "AmazonAuroraClient/0.1.0 TypeScript", schema: s.string() },
        { name: "X-APIMatic-Lang", value: "TypeScript", schema: s.string() },
        { name: "X-APIMatic-Package-Version", value: "0.1.0", schema: s.string() },
        { name: "X-APIMatic-Gen-Version", value: "4.0.0", schema: s.string() },
        { name: "X-APIMatic-OS", value: host.operatingSystem(), schema: s.optional(s.string()) },
        { name: "X-APIMatic-Runtime", value: host.runtimeDescription(), schema: s.optional(s.string()) },
      ],
      defaultQuery: [],
      defaultPathParams: [],
    });

    this.#servers = buildServers(options);

    this.#auth = buildAuthSchemes(options);
  }

  /**
   * Operations for managing Aurora cluster endpoints
   */
  get dbClusterEndpoints(): DbClusterEndpoints {
    return (this.#dbClusterEndpoints ??= new DbClusterEndpoints(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Operations for managing Aurora cluster parameter groups
   */
  get dbClusterParameterGroups(): DbClusterParameterGroups {
    return (this.#dbClusterParameterGroups ??= new DbClusterParameterGroups(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  /**
   * Operations for managing Aurora cluster snapshots
   */
  get dbClusterSnapshots(): DbClusterSnapshots {
    return (this.#dbClusterSnapshots ??= new DbClusterSnapshots(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Operations for managing Aurora DB clusters
   */
  get dbClusters(): DbClusters {
    return (this.#dbClusters ??= new DbClusters(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Operations for managing Aurora DB instances within clusters
   */
  get dbInstances(): DbInstances {
    return (this.#dbInstances ??= new DbInstances(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Operations for managing Aurora Global Databases
   */
  get globalClusters(): GlobalClusters {
    return (this.#globalClusters ??= new GlobalClusters(this.#rawClient, this.#servers, this.#auth));
  }
}
