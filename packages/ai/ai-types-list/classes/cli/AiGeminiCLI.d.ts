// md5:3e9f56e20f65a8efde900b86bea3f0a5 true
/** Provider orchestrator integrating Google Gemini CLI (`gemini`) with Vercel AI SDK v4 LanguageModel via Gemini configuration and JSON/NDJSON parser. @keywords Gemini CLI, Vercel AI SDK, LanguageModel, AiCli, provider orchestrator */
export declare class AiGeminiCLI extends AiCli<AiGeminiCliConfig, AiGeminiCliParser> {
    /** Initializes Google Gemini CLI configuration from providerOptions. @keywords constructor, Gemini CLI, providerOptions, configuration */
    constructor(providerOptions?: AiCallOptions['providerOptions']);
}