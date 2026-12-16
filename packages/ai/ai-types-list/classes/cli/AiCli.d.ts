// md5:171689da134a16ef305120c6502c62be true
/** Abstract provider orchestrator integrating a CLI executable with Vercel AI SDK v4 (`LanguageModel`) via lazy composition. @keywords ai cli orchestrator provider language-model */
export declare abstract class AiCli<TConfig extends AiCliConfig = AiCliConfig, TParser extends AiCliParser = AiCliParser> {
    /** Initializes CLI orchestrator with a provider-specific configuration manager. @keywords constructor init config */
    constructor(config: TConfig);
    /** Returns the CLI configuration manager instance. @keywords config settings */
    getConfig(): TConfig;
    /** Lazily initializes and returns the non-streaming generation executor (`AiCliGenerate`). @keywords generator generate non-streaming */
    getGenerator(): AiCliGenerate;
    /** Lazily initializes and returns the CLI output parser instance. @keywords parser output */
    getParser(): TParser;
    /** Lazily initializes and returns the child process manager (`AiCliProcess`). @keywords process child-process manager */
    getProcessManager(): AiCliProcess;
    /** Lazily initializes and returns the prompt serializer (`AiCliPrompt`). @keywords prompt serializer */
    getPrompt(): AiCliPrompt;
    /** Lazily initializes and returns the streaming generation executor (`AiCliStream`). @keywords stream streamer streaming */
    getStreamer(): AiCliStream;
    /** Lazily verifies `node:child_process` availability and returns a Vercel AI SDK provider factory. @keywords factory provider child_process */
    createFactory(): Promise<AiProviderFactory>;
    /** Creates a Vercel AI SDK v4 `LanguageModel` bound to an optional model identifier (defaults to CLI default). @keywords model language-model create */
    createModel(modelId?: string | null): AiCliLanguageModel;
}