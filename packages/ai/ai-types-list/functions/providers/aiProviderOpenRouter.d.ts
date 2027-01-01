// md5:b58c1d0f51ab97e8dcf9318fd83a0ba0 true
/**
 * Lazy OpenRouter provider built on `@ai-sdk/openai` Chat Completions API; reads only `OPENROUTER_API_KEY` (never falls back to `OPENAI_API_KEY`) and returns a `LanguageModel` factory. @keywords openrouter provider ai-sdk openai chat completions language model factory
 */
export declare function aiProviderOpenRouter(options?: AiConfigOptions): Promise<AiProviderFactory>;