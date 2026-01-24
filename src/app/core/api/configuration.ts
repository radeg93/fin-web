/**
 * Configuration interface for API requests
 */
export interface ConfigurationParameters {
  /**
   * Base URL for API requests
   */
  basePath?: string;

  /**
   * Whether to send cookies/credentials with cross-origin requests
   * Essential for HttpOnly cookies to work
   */
  withCredentials?: boolean;

  /**
   * Additional headers to include in requests
   */
  headers?: { [key: string]: string };
}

/**
 * API Configuration class
 * Used to configure HTTP clients for API communication
 */
export class Configuration {
  /**
   * Base URL for all API requests
   */
  basePath: string;

  /**
   * Whether to include credentials (cookies) with requests
   */
  withCredentials: boolean;

  /**
   * Custom headers to include with requests
   */
  headers: { [key: string]: string };

  constructor(params: ConfigurationParameters = {}) {
    this.basePath = params.basePath || '';
    this.withCredentials = params.withCredentials !== undefined ? params.withCredentials : false;
    this.headers = params.headers || {};
  }
}
