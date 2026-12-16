// md5:5d540c1dcf910f3f383c5d808c478227 true
/** Provider orchestrator integrating Qwen Code CLI (`qwen`) with Vercel AI SDK v4 (`LanguageModel`). @keywords qwen, ai-cli, language-model, vercel-ai-sdk, json, ndjson */
export declare class AiQwenCLI extends AiCli<AiQwenCliConfig, AiQwenCliParser> {
    /** Initializes Qwen Code CLI configuration from provider options. @keywords constructor, init, provider-options, config */
    constructor(providerOptions?: AiCallOptions['providerOptions']);
}