// md5:682f32a485b05a7920d0a65a64faf341 true
/** Parses JSON and NDJSON output from Qwen Code CLI (`qwen`) into Vercel AI SDK v4 structures. @keywords qwen, cli, parser, ndjson, json, vercel-ai-sdk */
export declare class AiQwenCliParser extends AiStreamJsonCliParser<AiQwenCliStreamEvent, AiQwenCliResultPayload, AiQwenCliUsage> {
    /** Initializes the parser with the Qwen Code CLI descriptor. @keywords constructor, qwen, parser */
    constructor();
}