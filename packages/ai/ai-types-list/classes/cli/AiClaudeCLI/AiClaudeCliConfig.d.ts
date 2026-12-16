// md5:d7787778aacd944e78977135d82ca4a7 true
/** Manages Claude Code CLI (`claude`) config (`command`, `cwd`, `args`, `env`, `timeoutMs`) from `providerOptions.claudeCli` and adds `--verbose --include-partial-messages` in `stream-json` mode. @keywords claude, cli, config, stream-json, providerOptions */
export declare class AiClaudeCliConfig extends AiCliConfig {
    /** Initializes Claude Code CLI configuration from `providerOptions`. @keywords constructor, claude, cli, config, providerOptions */
    constructor(providerOptions?: AiCallOptions['providerOptions']);
}