// md5:8cdbb919beee145d30096e577863c303 true
/** Manages AI client configuration, call options, and logging details @keywords ai config settings provider model */
export declare class AiConfig {
    /** Initializes AI configuration and optional invalidation callback @keywords constructor init config invalidate */
    constructor(config?: AiConfigOptions, onInvalidate?: ((resetClient?: boolean) => void) | undefined);
    /** Checks whether image compression is enabled @keywords compress image enabled check */
    isCompress(): boolean;
    /** Checks whether logging is enabled @keywords logger logging enabled check */
    isLogger(): boolean;
    /** Returns shallow copy of the current configuration @keywords get config options copy */
    get(): AiConfigOptions;
    /** Returns configured custom provider base URL @keywords get baseURL endpoint url */
    getBaseURL(): string | undefined;
    /** Returns shallow copy of image compression options or empty object @keywords get compress image options */
    getCompress(): AiImageCompressOptions;
    /** Returns formatted configuration details string for diagnostic logging @keywords get details logging format */
    getDetails(): string;
    /** Returns shallow copy of configured custom HTTP headers @keywords get headers http custom */
    getHeaders(): Record<string, string> | undefined;
    /** Returns configured unique provider cache identifier @keywords get id cache identifier */
    getId(): string | undefined;
    /** Returns configured API key @keywords get key api auth */
    getKey(): string | undefined;
    /** Returns configured logger toggle or custom handler function @keywords get logger handler option */
    getLogger(): AiLoggerOption;
    /** Returns configured maximum retry attempts on generation failure @keywords get maxRetries retry limit */
    getMaxRetries(): number;
    /** Returns configured model identifier @keywords get model id */
    getModel(): string | undefined;
    /** Returns shallow copy of additional provider and generation options @keywords get options call generation */
    getOptions(): AiCallOptions;
    /** Returns configured provider name registered in AiProviders @keywords get provider name */
    getProvider(): string | undefined;
    /** Returns configured request timeout in milliseconds @keywords get timeout milliseconds */
    getTimeoutMs(): number | undefined;
    /** Replaces configuration object and resets initialized client @keywords set config replace reset */
    set(config?: AiConfigOptions): this;
    /** Sets custom provider base URL and resets initialized client @keywords set baseURL endpoint reset */
    setBaseURL(baseURL?: string): this;
    /** Configures or disables automatic image compression without resetting client @keywords set compress image options */
    setCompress(compress?: AiImageCompressOptions | boolean): this;
    /** Sets custom HTTP headers and resets initialized client @keywords set headers http reset */
    setHeaders(headers?: Record<string, string>): this;
    /** Sets unique provider cache identifier and resets initialized client @keywords set id cache reset */
    setId(id?: string): this;
    /** Sets API key for authentication and resets initialized client @keywords set key api auth reset */
    setKey(key?: string): this;
    /** Sets logger toggle or custom handler without resetting client @keywords set logger handler */
    setLogger(logger?: AiLoggerOption): this;
    /** Sets maximum retry attempts on generation failure without resetting client @keywords set maxRetries retry */
    setMaxRetries(maxRetries?: number): this;
    /** Sets model identifier for generation without resetting client @keywords set model id */
    setModel(model?: string): this;
    /** Replaces additional provider and generation options and resets client @keywords set options call reset */
    setOptions(options?: AiCallOptions): this;
    /** Sets active provider name from AiProviders and resets initialized client @keywords set provider reset */
    setProvider(provider?: string): this;
    /** Sets or clears request timeout in milliseconds without resetting client @keywords set timeout milliseconds */
    setTimeoutMs(timeoutMs?: number): this;
}