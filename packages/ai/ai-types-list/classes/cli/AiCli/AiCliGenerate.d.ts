// md5:63a553308bc0d7cb80f38c767c24533e true
/** Executes non-streaming CLI (`--output-format json`) generation requests with UTF-8 stream decoding, abort/timeout guards, and `AiCliParser` output parsing. @keywords cli, generate, non-streaming, json, stdout, stderr, abort, timeout, parser */
export declare class AiCliGenerate {
    /** Binds generation execution to prompt serializer, process manager, output parser, and CLI descriptor. @keywords constructor, prompt, process, parser, descriptor */
    constructor(prompt: AiCliPrompt, processManager: AiCliProcess, parser: AiCliParser, descriptor: AiCliDescriptor);
    /** Executes a non-streaming generation call via CLI `--output-format json`. @keywords execute, generate, cli, non-streaming, json */
    execute(resolvedModelId: string, displayModelId: string, callOptions: AiCliCallOptions): Promise<AiCliGenerateResult>;
}