// md5:91dc44c5e7f1d911c940fdb0f239224e true
/** Manages GitHub Copilot CLI (`copilot`) execution config from `providerOptions.copilotCli`, enforcing `--output-format json` for generate and stream modes. @keywords copilot, cli, config, jsonl, providerOptions */
export declare class AiCopilotCliConfig extends AiCliConfig {
    /** Initializes GitHub Copilot CLI configuration from provider options. @keywords copilot, cli, config, constructor, providerOptions */
    constructor(providerOptions?: AiCallOptions['providerOptions']);
}