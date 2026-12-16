// md5:36bc38aae1aecd49f816a4afcc24a7a4 true
/** Cursor Agent CLI (`agent`) config manager; extracts `command`, `cwd`, `args`, `env`, `timeoutMs` from `providerOptions.cursorCli` and adds `--stream-partial-output` in `stream-json` mode. @keywords cursor, agent, cli, config, stream-json */
export declare class AiCursorCliConfig extends AiCliConfig {
    /** Initializes Cursor Agent CLI configuration from `providerOptions`. @keywords constructor, init, providerOptions, cursorCli */
    constructor(providerOptions?: AiCallOptions['providerOptions']);
}