// md5:a607611855bed740a1915157dd4c27a8 true
/** Configuration manager for OpenAI Codex CLI (`codex`) extracting `providerOptions.codexCli` settings and building `codex exec --json` arguments. @keywords codex, cli, config, providerOptions */
export declare class AiCodexCliConfig extends AiCliConfig {
    /** Initializes OpenAI Codex CLI configuration from `providerOptions`. @keywords codex, constructor, providerOptions, config */
    constructor(providerOptions?: AiCallOptions['providerOptions']);
    /** Builds `codex exec --json` CLI argument vector for the target model and prompt. @keywords codex, args, cli, exec, json */
    toArgs(_outputFormat: AiCliOutputFormat, modelId: string, promptText: string): string[];
}