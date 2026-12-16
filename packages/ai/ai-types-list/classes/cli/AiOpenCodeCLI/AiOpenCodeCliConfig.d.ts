// md5:649bea7f8963995e66beda51c834f594 true
/** Configuration manager for OpenCode CLI (`opencode`) execution, extracting `providerOptions.openCodeCli` settings and building run arguments. @keywords opencode, cli, config, providerOptions */
export declare class AiOpenCodeCliConfig extends AiCliConfig {
    /** Initializes OpenCode CLI configuration from `providerOptions.openCodeCli`. @keywords init, config, providerOptions */
    constructor(providerOptions?: AiCallOptions['providerOptions']);
    /** Builds `opencode run --format json` argument vector for the target model (`provider/model`) and prompt text. @keywords args, opencode, cli, model, prompt */
    toArgs(_outputFormat: AiCliOutputFormat, modelId: string, promptText: string): string[];
}