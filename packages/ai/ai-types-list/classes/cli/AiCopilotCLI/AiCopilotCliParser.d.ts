// md5:b439ff9b0d53e3b349e911504cb8d746 true
/** Parses GitHub Copilot CLI NDJSON output into Vercel AI SDK v4 structures. @keywords copilot, cli, ndjson, parser, ai-sdk */
export declare class AiCopilotCliParser extends AiCliParser {
    /** Initializes the parser with the GitHub Copilot CLI descriptor. @keywords constructor, init, copilot */
    constructor();
    /** Parses an NDJSON line into a Copilot stream event, or returns undefined for plain text or missing type discriminator. @keywords parse, stream, event, ndjson */
    parseStreamEvent(rawLine: string): AiCopilotCliStreamEvent | undefined;
    /** Parses an NDJSON line into a normalized AiCliStreamAction, or returns undefined for plain text. @keywords parse, stream, action, ndjson */
    parseStreamLine(rawLine: string): AiCliStreamAction | undefined;
    /** Parses Copilot CLI stdout NDJSON stream into a generation result, falling back to plain text if no events match. @keywords generate, result, stdout, ndjson, fallback */
    toGenerateResult(stdoutText: string, displayModelId: string): AiCliGenerateResult;
    /** Converts GitHub Copilot CLI token usage metrics into normalized Vercel AI SDK v4 usage format. @keywords usage, tokens, metrics, convert */
    toUsage(usage?: Readonly<AiCopilotCliUsage> | null): AiCliUsage;
}