// md5:10a9316e698b2524f1cc1380f619cac6 true
/** Provider orchestrator integrating Google Antigravity CLI (`agy`) with Vercel AI SDK v4 (`LanguageModel`) using JSON/NDJSON parsing. @keywords antigravity, agy, cli, provider, ai-sdk, language-model */
export declare class AiAntigravityCLI extends AiCli<AiAntigravityCliConfig, AiAntigravityCliParser> {
    /** Initializes Antigravity CLI configuration from `providerOptions`. @keywords constructor, init, providerOptions, antigravity */
    constructor(providerOptions?: AiCallOptions['providerOptions']);
}