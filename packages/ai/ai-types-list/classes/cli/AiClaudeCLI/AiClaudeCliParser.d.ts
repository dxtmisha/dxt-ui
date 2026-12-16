// md5:24256dde6229d50a987da2c00e793129 true
/** Parses Claude Code CLI JSON and NDJSON output into Vercel AI SDK v4 structures. @keywords claude, cli, parser, ndjson, json, vercel-ai-sdk */
export declare class AiClaudeCliParser extends AiStreamJsonCliParser<AiClaudeCliStreamEvent, AiClaudeCliResultPayload, AiClaudeCliUsage> {
    /** Initializes parser with the Claude Code CLI descriptor. @keywords constructor, claude, cli, parser */
    constructor();
}