// md5:a80babf3bb9a4b40f50b90edc0f5725e true
/** Browser/SSR-safe HTTP/SSE backend proxy implementing Vercel AI SDK v4 LanguageModel via custom endpoint to keep API keys server-side. @keywords proxy, endpoint, SSE, LanguageModel, SSR, browser */
export declare class AiEndpoint {
    /** Initializes endpoint configuration from client config and endpoint options. @keywords constructor, config, options, endpoint */
    constructor(config?: AiConfigOptions & AiEndpointOptions);
    /** Lazily initializes and returns the endpoint parser instance. @keywords parser, lazy-init, AiEndpointParser */
    getParser(): AiEndpointParser;
    /** Returns a Vercel AI SDK provider factory creating LanguageModel instances bound to this endpoint. @keywords factory, provider, AiProviderFactory */
    createFactory(): AiProviderFactory;
    /** Creates a Vercel AI SDK v4 LanguageModel bound to the specified model ID (defaults to 'default'). @keywords createModel, LanguageModel, modelId */
    createModel(modelId?: string): AiCliLanguageModel;
}