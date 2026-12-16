// md5:f299bb0fbb93cec41ea46023e37889e5 true
/** Abstract base AI client orchestrating shared managers (`AiConfig`, `AiLogger`, `AiModel`, `AiRunner`, `AiTools`, `AiPrompt`, `AiImages`, `AiFiles`, `AiContents`) and user-message assembly. @keywords ai, base, client, abstract, managers */
export declare abstract class AiBase {
    /** Initializes configuration manager and optional initial tool definitions. @keywords constructor, init, config, options */
    constructor(config?: AiBaseConfigOptions);
    /** Returns `AiConfig` manager for reading and updating client configuration. @keywords config, settings, options */
    getConfig(): AiConfig;
    /** Returns `AiContents` manager for reading, adding, and resetting text contents. @keywords contents, text, messages */
    getContents(): AiContents;
    /** Returns `AiFiles` manager for reading, adding, and resetting file attachments. @keywords files, attachments */
    getFiles(): AiFiles;
    /** Returns `AiImages` manager for reading, adding, and resetting image attachments. @keywords images, vision, attachments */
    getImages(): AiImages;
    /** Returns defensive snapshot of the most recent generation or stream result (`status`, `text`, `usage`, `finishReason`, `error`). @keywords lastResult, response, status, usage, error */
    getLastResult(): AiGenerateResult<unknown> | undefined;
    /** Returns `AiLogger` manager for diagnostic logging. @keywords logger, logging, diagnostics */
    getLogger(): AiLogger;
    /** Returns `AiModel` manager for language model resolution and caching. @keywords model, llm, provider */
    getModel(): AiModel;
    /** Returns `AiPrompt` manager for reading, adding, and resetting system prompt text. @keywords prompt, system */
    getPrompt(): AiPrompt;
    /** Returns `AiRunner` instance responsible for executing `generateText()` and `streamText()`. @keywords runner, generateText, streamText, execute */
    getRunner(): AiRunner;
    /** Returns `AiTools` manager for registering tools, `toolChoice`, and `stopWhen` conditions. @keywords tools, toolChoice, stopWhen, functionCalling */
    getTools(): AiTools;
    /** Returns cumulative token usage statistics across completed requests on this client. @keywords usage, tokens, totalUsage, metrics */
    getTotalUsage(): AiTotalUsage;
    /** Clears accumulated prompt, images, files, and contents. @keywords reset, clear, cleanup */
    reset(): this;
    /** Resets cumulative token usage statistics to zero. @keywords resetTotalUsage, reset, tokens, usage */
    resetTotalUsage(): this;
}