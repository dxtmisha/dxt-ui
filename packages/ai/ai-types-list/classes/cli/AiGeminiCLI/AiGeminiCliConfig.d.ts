// md5:fcfc716e8db5196fb2fbca8f0c398934 true
/** Manages Google Gemini CLI (`gemini`) execution config (`command`, `cwd`, `args`, `env`, `timeoutMs`) from `providerOptions.geminiCli`. @keywords gemini, cli, config, providerOptions */
export declare class AiGeminiCliConfig extends AiCliConfig {
    /** Initializes Gemini CLI configuration from `providerOptions`. @keywords constructor, gemini, cli, config, providerOptions */
    constructor(providerOptions?: AiCallOptions['providerOptions']);
}