// md5:86c5a1c4e0d263362d880505723819bd true
/** Provider orchestrator integrating Cursor Agent CLI with Vercel AI SDK v4 LanguageModel using JSON/NDJSON parsing @keywords cursor-cli provider-orchestrator vercel-ai-sdk language-model */
export declare class AiCursorCLI extends AiCli<AiCursorCliConfig, AiCursorCliParser> {
    /** Initializes Cursor Agent CLI configuration from provider options @keywords constructor cursor-cli provider-options */
    constructor(providerOptions?: AiCallOptions['providerOptions']);
}