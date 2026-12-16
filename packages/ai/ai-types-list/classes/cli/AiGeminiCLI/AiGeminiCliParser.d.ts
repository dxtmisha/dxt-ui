// md5:1884a3720495f52e10fa57b0c0986271 true
/** Parses Google Gemini CLI JSON and NDJSON outputs into Vercel AI SDK v4 structures. @keywords gemini, cli, parser, ndjson, json, vercel-ai-sdk */
export declare class AiGeminiCliParser extends AiCliParser {
    /** Initializes parser with the Google Gemini CLI descriptor. @keywords gemini, constructor, cli-parser */
    constructor();
    /** Parses a Gemini CLI stream-json NDJSON line into an event or undefined for plain text. @keywords parse, stream, ndjson, gemini-event */
    parseStreamEvent(rawLine: string): AiGeminiCliStreamEvent | undefined;
    /** Normalizes a Gemini CLI NDJSON line into an AiCliStreamAction or undefined for plain text. @keywords parse, stream-action, ndjson, normalize */
    parseStreamLine(rawLine: string): AiCliStreamAction | undefined;
    /** Converts Gemini CLI JSON stdout into an AiCliGenerateResult with plain-text fallback. @keywords generate, json, stdout, result, gemini */
    toGenerateResult(stdoutText: string, displayModelId: string): AiCliGenerateResult;
    /** Maps Gemini CLI stats (flat, tokens, or models) into Vercel AI SDK v4 usage format. @keywords usage, tokens, stats, gemini */
    toUsage(stats?: Readonly<AiGeminiCliStats> | null): AiCliUsage;
}