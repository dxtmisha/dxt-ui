// md5:2716ca72ade893507ab53ca6980a74f1 true
/** Provider orchestrator integrating GitHub Copilot CLI (`copilot`) with Vercel AI SDK v4 (`LanguageModel`), extending `AiCli` with Copilot configuration and NDJSON output parsing. @keywords copilot, github, ai-sdk, cli, ndjson, provider */
export declare class AiCopilotCLI extends AiCli<AiCopilotCliConfig, AiCopilotCliParser> {
    /** Initializes GitHub Copilot CLI configuration from `providerOptions`. @keywords constructor, copilot, config, providerOptions */
    constructor(providerOptions?: AiCallOptions['providerOptions']);
}