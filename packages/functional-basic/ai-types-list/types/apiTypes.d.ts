// md5:e2489f75635eb0a9b9e682077abf1ac2 true
/** Supported HTTP methods for API requests. @keywords http, method, rest, verb */
export declare enum ApiMethodItem {
  delete = "DELETE",
  get = "GET",
  post = "POST",
  put = "PUT",
  patch = "PATCH"
}

/** Cached API response entry with timestamp and validity duration. @keywords cache, item, storage */
export type ApiCacheItem<T = any> = {
  /** Cached payload value. */
  value: T;
  /** Age of the cache entry. */
  age?: number;
  /** Cache lifespan in seconds. */
  cacheAge: number;
};

/** Keyed collection of cached API response items. @keywords cache, list, storage */
export type ApiCacheList = Record<string, ApiCacheItem>;

/** Global API client configuration options. @keywords api, config, client, options */
export type ApiConfig = {
  /** Base URL for API requests. */
  urlRoot?: string;
  /** Base origin (protocol and domain) for requests. */
  origin?: string;
  /** Default request headers or header factory. */
  headers?: ApiHeadersValue;
  /** Default payload data or data factory. */
  requestDefault?: ApiDefaultValue;
  /** Lifecycle hook executed before dispatching a request. */
  preparation?: (apiFetch: ApiFetch) => Promise<void>;
  /** Lifecycle hook executed after receiving a response. */
  end?: (query: Response, apiFetch: ApiFetch) => Promise<ApiPreparationEnd>;
  /** Request timeout duration in milliseconds. */
  timeout?: number;
  /** Enable development diagnostic logging. */
  devMode?: boolean;
  /** Execution wrapper around request calls. */
  wrapper?: <R>(callback: () => Promise<R>, apiFetch: ApiFetch) => Promise<R>;
};

/** API response data wrapper conditional on array or object payload. @keywords response, payload, data */
export type ApiData<T = any> = T extends any[] ? T : ApiDataItem<T>;

/** Response status and error validation details. @keywords validation, response, status, error */
export type ApiDataValidation = {
  /** Response status category. */
  status?: ApiStatusType;
  /** Status or error code. */
  code?: string | number;
  /** Informational or error message. */
  message?: string;
  /** Detailed error descriptor. */
  error?: {
    code?: string | number;
    message?: string;
  };
};

/** Normalized API response item enriched with validation and metadata. @keywords response, item, payload */
export type ApiDataItem<T = any> = T & ApiDataValidation & {
  /** Primary payload data. */
  data?: T;
  /** Success status indicator. */
  success?: boolean;
  /** Response status metadata. */
  statusObject?: ApiStatusItem;
  /** Error descriptor object. */
  errorObject?: ApiErrorItem;
};

/** Request headers record or factory function. @keywords headers, http */
export type ApiHeadersValue = Record<string, string> | (() => Record<string, string>);

/** Default request payload record or factory function. @keywords default, payload, request */
export type ApiDefaultValue = Record<string, any> | (() => Record<string, any>);

/** Request execution options and parameters for API fetch operations. @keywords fetch, request, options, http */
export type ApiFetch = {
  /** Whether to prefix with base API URL. */
  api?: boolean;
  /** Relative endpoint path. */
  path?: string;
  /** Fully qualified request URL overriding api and path. */
  pathFull?: string;
  /** HTTP request method. */
  method?: ApiMethod;
  /** Request body payload or query parameters. */
  request?: FormData | Record<string, any> | string;
  /** Whether to append authorization headers. */
  auth?: boolean;
  /** Custom request headers (null to omit headers). */
  headers?: Record<string, string> | null;
  /** Content-Type header value. */
  type?: string;
  /** Extract data property from response payload. */
  toData?: boolean;
  /** Store and retrieve response in global cache. */
  global?: boolean;
  /** Enable development logging. */
  devMode?: boolean;
  /** Suppress console error output. */
  hideError?: boolean;
  /** Suppress loading state triggers. */
  hideLoading?: boolean;
  /** Number of retry attempts on failure. */
  retry?: number;
  /** Delay between retry attempts in milliseconds. */
  retryDelay?: number;
  /** Custom response processor callback. */
  queryReturn?: (query: Response) => Promise<any | ApiDataValidation>;
  /** Execute global preparation hooks. */
  globalPreparation?: boolean;
  /** Execute global completion hooks. */
  globalEnd?: boolean;
  /** Underlying fetch RequestInit overrides. */
  init?: RequestInit;
  initError?: boolean;
  /** Request timeout in milliseconds. */
  timeout?: number;
  /** AbortController for request cancellation. */
  controller?: AbortController;
  /** Global cache duration in seconds. */
  cache?: number;
  /** Enable client-side response caching in browser. */
  enableClientCache?: boolean;
  /** Cache namespace identifier for partitioning entries. */
  cacheId?: number | string;
  /** Maximum allowable reset attempts during completion hook. */
  endResetLimit?: number;
  /** Wrapper callback intercepting execution. */
  wrapper?: <R>(callback: () => Promise<R>, apiFetch: ApiFetch) => Promise<R>;
};

/** Preloaded SSR hydration entry matching a request to a mock response. @keywords hydration, ssr, cache */
export type ApiHydrationItem = {
  /** URL path pattern or string to match. */
  path: string;
  /** Expected HTTP method. */
  method: ApiMethod;
  /** Expected request payload or wildcard '*any'. */
  request?: ApiFetch['request'];
  /** Response data unwrapping flag. */
  toData?: boolean;
  /** Static response data or response factory. */
  response: any;
};

export type ApiHydrationList = ApiHydrationItem[];

/** Error storage rule for tracking and validating API failure conditions. @keywords error, storage, matcher */
export type ApiErrorStorageItem = Record<string, any> & {
  /** URL pattern or string to match. */
  url: string | RegExp;
  /** Target HTTP method. */
  method: ApiMethodItem;
  /** Error identifier code. */
  code?: string | number;
  /** HTTP response status code. */
  status?: number;
  /** Custom response validation predicate. */
  validation?: (response: Response) => boolean;
  /** Error message string or dynamic message generator. */
  message?: string | ((response?: Response) => string);
};

export type ApiErrorStorageList = ApiErrorStorageItem[];

/** HTTP method name string or enum variant. @keywords http, method, verb */
export type ApiMethod = string | ApiMethodItem;

/** Result object returned by API lifecycle preparation or end hooks. @keywords hook, lifecycle, reset */
export type ApiPreparationEnd = {
  /** Flag to trigger request reset. */
  reset?: boolean;
  /** Hook execution payload. */
  data?: any;
};

/** Default response scenario identifier for the API response emulator. @keywords mock, emulator, default */
export declare const API_RESPONSE_EMULATOR_DEFAULT = "default";

/** Named mock response scenarios for an API response emulator. @keywords mock, emulator, responses */
export type ApiResponseEmulatorResponses = Record<string, ApiResponseItem['response']> & {
  /** Fallback response when no active scenario key is selected. */
  [API_RESPONSE_EMULATOR_DEFAULT]?: ApiResponseItem['response'];
};

/** Emulation rule and response catalog for API mocking. @keywords emulator, mock, testing */
export type ApiResponseEmulatorItem = {
  /** Unique emulator rule identifier. */
  id: string;
  /** Request matcher configuration. */
  emulator: Omit<ApiResponseItem, 'response'>;
  /** Map of named response outcomes. */
  responses: ApiResponseEmulatorResponses;
};

export type ApiResponseEmulatorList = ApiResponseEmulatorItem[];

/** Mock response configuration with matching rules and payload generator. @keywords mock, response, fixture */
export type ApiResponseItem = {
  /** Path string or pattern to match. */
  path: string | RegExp;
  /** Target HTTP method. */
  method: ApiMethod;
  /** Expected request body or wildcard '*any'. */
  request?: ApiFetch['request'] | '*any';
  /** Automatically unwrap response payload. */
  toData?: boolean;
  /** Static response payload or mock handler function. */
  response: any | ((request?: ApiFetch['request']) => any);
  /** Flag or condition disabling this mock. */
  disable?: any;
  /** Restrict mock rule to global requests. */
  isForGlobal?: boolean;
  /** Simulated artificial network latency in milliseconds. */
  lag?: any;
};

/** Status summary tracking response metrics and error state. @keywords status, response, result */
export type ApiStatusItem = {
  /** HTTP status code. */
  status?: number;
  /** HTTP status text. */
  statusText?: string;
  /** Error description. */
  error?: string;
  /** Last recorded response body. */
  lastResponse?: any;
  /** Last recorded status type. */
  lastStatus?: ApiStatusType;
  /** Last recorded error code. */
  lastCode?: string;
  /** Last recorded status message. */
  lastMessage?: string;
};

/** Severity category for API responses. @keywords status, level, severity */
export type ApiStatusType = 'success' | 'error' | 'warning' | 'info';