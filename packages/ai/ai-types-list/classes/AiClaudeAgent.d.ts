// md5:1558045c53e91058cb161f9d988f058a true
/** Provider orchestrator integrating `@anthropic-ai/claude-agent-sdk` with Vercel AI SDK v4 (`LanguageModel`) for `doGenerate()` and `doStream()` via `query()`. @keywords claude-agent-sdk, vercel-ai-sdk, language-model, provider, doGenerate, doStream */
export declare class AiClaudeAgent {
    /** Initializes Claude Agent SDK provider configuration. @keywords constructor, config, claude-agent-sdk */
    constructor(config?: AiConfigOptions);
    /** Lazily initializes and returns the `AiClaudeCliParser` instance for token usage normalization. @keywords parser, usage, normalization, AiClaudeCliParser */
    getParser(): AiClaudeCliParser;
    /** Lazily initializes and returns the `AiCliPrompt` serializer instance. @keywords prompt, serializer, AiCliPrompt */
    getPrompt(): AiCliPrompt;
    /** Lazily imports `@anthropic-ai/claude-agent-sdk` and returns a Vercel AI SDK provider factory function. @keywords factory, claude-agent-sdk, provider, lazy-import */
    createFactory(): Promise<AiProviderFactory>;
    /** Creates a Vercel AI SDK v4 compatible `LanguageModel` bound to the specified model ID. @keywords createModel, LanguageModel, modelId, vercel-ai-sdk */
    createModel(modelId?: string | null): AiCliLanguageModel;
}