// md5:bb3deca6d3ca8c5575d36b45a9e8ad17 true
/** Parses OpenAI Codex CLI (`codex exec --json`) NDJSON output into Vercel AI SDK v4 structures. @keywords codex, parser, ndjson, openai, ai-sdk */
export declare class AiCodexCliParser extends AiCliParser {
    /** Initializes parser with the OpenAI Codex CLI descriptor. @keywords constructor, codex, init */
    constructor();
    /** Parses an NDJSON line from `codex exec --json` into a stream event or undefined for plain text. @keywords parse, ndjson, stream, event */
    parseStreamEvent(rawLine: string): AiCodexCliStreamEvent | undefined;
    /** Parses an NDJSON line into a normalized `AiCliStreamAction` or undefined for plain text. @keywords parse, stream, line, action */
    parseStreamLine(rawLine: string): AiCliStreamAction | undefined;
    /** Converts `codex exec --json` stdout NDJSON stream into `AiCliGenerateResult`, falling back to plain text. @keywords generate, result, stdout, ndjson */
    toGenerateResult(stdoutText: string, displayModelId: string): AiCliGenerateResult;
    /** Converts OpenAI Codex CLI token usage metrics into Vercel AI SDK v4 usage format. @keywords usage, tokens, metrics */
    toUsage(usage?: Readonly<AiCodexCliUsage> | null): AiCliUsage;
}