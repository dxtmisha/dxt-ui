// md5:7917669d8f6b5426f169491c9c65b3b4 true
/** Parses NDJSON outputs from OpenCode CLI (`opencode run --format json`) into Vercel AI SDK v4 structures. @keywords opencode, cli, ndjson, parser, ai-sdk */
export declare class AiOpenCodeCliParser extends AiCliParser {
    /** Initializes parser with the OpenCode CLI descriptor. @keywords constructor, opencode, cli, parser */
    constructor();
    /** Parses an NDJSON line into an OpenCode stream event, returning undefined for plain text or missing type discriminator. @keywords opencode, ndjson, stream, event, parse */
    parseStreamEvent(rawLine: string): AiOpenCodeCliStreamEvent | undefined;
    /** Parses an NDJSON line into a normalized stream action, returning undefined for plain text fallback. @keywords opencode, ndjson, stream, action, parse */
    parseStreamLine(rawLine: string): AiCliStreamAction | undefined;
    /** Parses OpenCode CLI stdout NDJSON stream into a generation result, falling back to plain text if no events match. @keywords opencode, stdout, generate, result, ndjson */
    toGenerateResult(stdoutText: string, displayModelId: string): AiCliGenerateResult;
    /** Converts OpenCode CLI token metrics into normalized Vercel AI SDK v4 usage format. @keywords opencode, tokens, usage, metrics */
    toUsage(tokens?: Readonly<AiOpenCodeCliTokens> | null): AiCliUsage;
}