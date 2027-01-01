// md5:776c230ae2a57494e323058d98437cbb true
/**
 * Lazily loads `@ai-sdk/openai` and returns a Groq provider factory; defaults `baseURL` to `https://api.groq.com/openai/v1`, `name` to `'groq'`, and resolves `apiKey` from `GROQ_API_KEY`. Throws `ErrorCenterError` if the package cannot be loaded. @keywords groq provider openai lazy factory ai config chat completions
 */
export declare function aiProviderGroq(options?: AiConfigOptions): Promise<AiProviderFactory>;