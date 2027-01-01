// md5:bb1bf2d79ae717cc35b295ab5872cd90 true
/** Lazily imports `@ai-sdk/openai` and returns a factory that creates an OpenAI (ChatGPT) provider from `AiConfigOptions`; rejects if the module fails to load. @keywords openai chatgpt ai provider factory lazy dynamic-import */
export declare function aiProviderOpenAi(options?: AiConfigOptions): Promise<AiProviderFactory>;