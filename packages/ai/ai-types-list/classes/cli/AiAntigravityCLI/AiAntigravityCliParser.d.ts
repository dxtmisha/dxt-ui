// md5:89be511d647644a7e7af8572e0f414d7 true
/** Parses JSON and NDJSON output from Google Antigravity CLI (`agy`) into Vercel AI SDK v4 structures. @keywords antigravity agy cli parser json ndjson */
export declare class AiAntigravityCliParser extends AiCliParser {
    /** Initializes parser with the Antigravity CLI descriptor. @keywords constructor antigravity cli parser */
    constructor();
    /** Parses an NDJSON line from `agy --output-format stream-json`, returning `undefined` for plain text or missing `event` discriminator. @keywords parse stream event ndjson agy */
    parseStreamEvent(rawLine: string): AiAntigravityCliStreamEvent | undefined;
    /** Parses an NDJSON line into a normalized `AiCliStreamAction`, returning `undefined` for plain text fallback. @keywords parse stream line action ndjson */
    parseStreamLine(rawLine: string): AiCliStreamAction | undefined;
    /** Parses raw `stdout` from `agy --output-format json` into `AiCliGenerateResult`, falling back to plain text if no JSON envelope is present. @keywords generate result stdout json parse */
    toGenerateResult(stdoutText: string, displayModelId: string): AiCliGenerateResult;
    /** Converts Antigravity CLI token usage metrics into Vercel AI SDK v4 `AiCliUsage` format. @keywords token usage metrics convert */
    toUsage(usage?: Readonly<AiAntigravityCliUsage> | null): AiCliUsage;
}