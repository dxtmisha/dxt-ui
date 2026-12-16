// md5:e7365d3d2e74b24cf9d912a8fb717354 true
/** Parses Cursor Agent CLI (`agent`) JSON/NDJSON outputs into Vercel AI SDK v4 structures, handling Cursor `assistant` stream events. @keywords cursor, cli, agent, parser, json, ndjson, ai-sdk, stream */
export declare class AiCursorCliParser extends AiStreamJsonCliParser<AiCursorCliStreamEvent, AiCursorCliResultPayload, AiCursorCliUsage> {
    /** Initializes the parser with `AI_CURSOR_CLI_DESCRIPTOR`. @keywords constructor, init, cursor, descriptor */
    constructor();
}