// md5:bf7a56e3e306de22182c9740df1746dc true
/** Configuration manager for Qwen Code CLI (`qwen`); extracts `command`, `cwd`, `args`, `env`, and `timeoutMs` from `providerOptions.qwenCli` and adds `--include-partial-messages` in `stream-json` mode. @keywords qwen, cli, config, stream-json */
export declare class AiQwenCliConfig extends AiCliConfig {
    /** Initializes Qwen Code CLI configuration from `providerOptions`. @keywords qwen, cli, constructor, options */
    constructor(providerOptions?: AiCallOptions['providerOptions']);
}