// md5:f4d4d7f63d5322c1302400eb3a1f643d true
/** Abstract base parser converting CLI JSON and NDJSON outputs into Vercel AI SDK v4 structures. @keywords parser, cli, json, ndjson, vercel-ai-sdk */
export declare abstract class AiCliParser {
    /** Binds parser to a CLI provider metadata descriptor. @keywords constructor, descriptor, metadata */
    constructor(descriptor: AiCliDescriptor);
    /** Builds a normalized LanguageModelV4GenerateResult with text, model ID, and optional metadata. @keywords generate-result, normalize, metadata, usage */
    createGenerateResult(text: string, displayModelId: string, metadata?: { id?: string; rawFinishReason?: string; usage?: AiCliUsage; }): AiCliGenerateResult;
    /** Parses a trimmed NDJSON line into a normalized stream action, or undefined for plain text fallback. @keywords stream, ndjson, parse, line */
    abstract parseStreamLine(rawLine: string): AiCliStreamAction | undefined;
    /** Returns an empty normalized Vercel AI SDK v4 token usage object. @keywords usage, tokens, empty, metrics */
    toEmptyUsage(): AiCliUsage;
    /** Parses raw non-streaming JSON stdout into a LanguageModelV4GenerateResult. @keywords stdout, json, parse, generate-result */
    abstract toGenerateResult(stdoutText: string, displayModelId: string): AiCliGenerateResult;
}