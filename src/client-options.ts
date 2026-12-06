import type { SecretProvider } from "./core/auth/credentials.js";
import type { CoreClientOptions } from "./core/client-options.js";

export type ClientOptions = SdkClientOptions & CoreClientOptions;

type SdkClientOptions = ServerOptions & {
  /**
   * AWS Signature Version 4
   *
   * @remarks
   * Unset, it is read from `AMAZON_AURORA_SIGV4`.
   */
  readonly sigv4?: SecretProvider | undefined;
};

type ServerOptions = {
  /** Amazon Aurora API endpoint (via Amazon RDS) */
  readonly serverOptions?: {
    baseUrl?: string;
  };
};
