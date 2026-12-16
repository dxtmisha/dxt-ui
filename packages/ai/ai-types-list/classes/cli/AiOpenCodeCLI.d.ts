// md5:046d5c29add282c6cf430ef466d23efb true
/** Provider orchestrator integrating OpenCode CLI with Vercel AI SDK v4 via NDJSON parsing. @keywords opencode, cli, provider, ai-sdk, ndjson, orchestrator */
export declare class AiOpenCodeCLI extends AiCli<AiOpenCodeCliConfig, AiOpenCodeCliParser> {
    /** Initializes OpenCode CLI configuration from provider options. @keywords constructor, opencode, config, providerOptions */
    constructor(providerOptions?: AiCallOptions['providerOptions']);
}