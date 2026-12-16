// md5:0d8933eb1ba89c3bd6135e7d16d2ab63 true
/** Provider orchestrator integrating OpenAI Codex CLI with Vercel AI SDK v4 LanguageModel via NDJSON parsing. @keywords codex openai cli vercel ai-sdk ndjson provider */
export declare class AiCodexCLI extends AiCli<AiCodexCliConfig, AiCodexCliParser> {
    /** Initializes Codex CLI configuration from optional provider-specific options. @keywords constructor codex config providerOptions */
    constructor(providerOptions?: AiCallOptions['providerOptions']);
}