// md5:da4be587a7ba0f77fe3753c3772a287c true
/** Provider orchestrator integrating Claude Code CLI (`claude`) with Vercel AI SDK v4 (`LanguageModel`), adding CLI config and JSON/NDJSON parsing. @keywords claude, cli, provider, orchestrator, vercel ai sdk, ndjson */
export declare class AiClaudeCLI extends AiCli<AiClaudeCliConfig, AiClaudeCliParser> {
    /** Initializes Claude Code CLI configuration from `providerOptions`. @keywords constructor, providerOptions, config, claude cli */
    constructor(providerOptions?: AiCallOptions['providerOptions']);
}