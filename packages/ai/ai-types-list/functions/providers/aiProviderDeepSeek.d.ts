// md5:30b189e447e489a04efbb93bb9479d82 true
/**
 * Lazily builds a DeepSeek provider via `@ai-sdk/openai` Chat Completions, defaulting `baseURL` to `https://api.deepseek.com`, `name` to `'deepseek'`, and resolving `apiKey` from `DEEPSEEK_API_KEY`; throws `ErrorCenterError` if the package fails to load.
 * @keywords deepseek provider factory ai-sdk openai chat completions lazy language model
 */
export declare function aiProviderDeepSeek(options?: AiConfigOptions): Promise<AiProviderFactory>;