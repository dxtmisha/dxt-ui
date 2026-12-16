// md5:a8bafd84bdadc9d174d5fc54d38ee86f true
/** Browser- and SSR-safe AI provider factory for custom HTTP/SSE backend endpoints, keeping API keys and prompts server-side. @keywords ai, provider, endpoint, http, sse, ssr, client, chat */
export declare function aiProviderEndpoint(options?: AiConfigOptions & AiEndpointOptions): AiProviderFactory;