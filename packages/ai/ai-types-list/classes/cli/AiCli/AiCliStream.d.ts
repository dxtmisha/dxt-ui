// md5:85794ceeac4de4585ba569a6dfe3070a true
/** Executes streaming CLI (`--output-format stream-json`) requests and converts NDJSON events to a Vercel AI SDK v4 `ReadableStream`. @keywords cli stream ndjson stream-json readable-stream */
export declare class AiCliStream {
    /** Binds stream execution to prompt serializer, process manager, parser, and CLI descriptor. @keywords constructor init */
    constructor(prompt: AiCliPrompt, processManager: AiCliProcess, parser: AiCliParser, descriptor: AiCliDescriptor);
    /** Executes a streaming generation call via CLI `--output-format stream-json`. @keywords execute stream generate */
    execute(resolvedModelId: string, displayModelId: string, callOptions: AiCliCallOptions): Promise<AiCliStreamResult>;
}