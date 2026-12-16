// md5:0a27b558473607ebc4177349d30a4f52 true
/** Token usage metrics emitted by Claude-compatible `stream-json` CLIs. @keywords stream-json, token usage, cli metrics */
export type AiStreamJsonCliUsage = {
    input_tokens?: number;
    cache_read_input_tokens?: number;
    cache_creation_input_tokens?: number;
    output_tokens?: number;
};
/** Result payload envelope emitted by Claude-compatible `stream-json` CLIs. @keywords stream-json, result payload, cli envelope */
export type AiStreamJsonCliResultPayload = {
    type?: string;
    subtype?: string;
    is_error?: boolean;
    result?: string;
    session_id?: string;
    usage?: AiStreamJsonCliUsage;
};
/** NDJSON stream event emitted by Claude-compatible `stream-json` CLIs. @keywords ndjson, stream event, delta */
export type AiStreamJsonCliStreamEvent = AiStreamJsonCliResultPayload & {
    type?: string;
    event?: {
        type?: string;
        delta?: {
            type?: string;
            text?: string;
        };
    };
};
/** Abstract base parser for Claude-compatible `--output-format json` and `stream-json` CLIs (`AiClaudeCliParser`, `AiQwenCliParser`, `AiCursorCliParser`). @keywords stream-json parser, claude cli, base parser */
export declare abstract class AiStreamJsonCliParser<TEvent extends AiStreamJsonCliStreamEvent = AiStreamJsonCliStreamEvent, TPayload extends AiStreamJsonCliResultPayload = AiStreamJsonCliResultPayload, TUsage extends AiStreamJsonCliUsage = AiStreamJsonCliUsage> extends AiCliParser {
    /** Parses a single NDJSON line from `--output-format stream-json`; returns `undefined` for plain text or missing string `type`. @keywords ndjson, parse stream event, stream-json */
    parseStreamEvent(rawLine: string): TEvent | undefined;
    /** Parses a trimmed NDJSON line into a normalized `AiCliStreamAction`, or `undefined` for plain text fallback. @keywords parse stream line, stream action, ndjson */
    parseStreamLine(rawLine: string): AiCliStreamAction | undefined;
    /** Parses raw `--output-format json` stdout into `AiCliGenerateResult`, falling back to plain text if no JSON envelope is recognized. @keywords generate result, json output, parse stdout */
    toGenerateResult(stdoutText: string, displayModelId: string): AiCliGenerateResult;
    /** Converts Claude-compatible CLI token usage into normalized `AiCliUsage` format. @keywords token usage, normalize usage, ai sdk */
    toUsage(usage?: Readonly<TUsage> | null): AiCliUsage;
}