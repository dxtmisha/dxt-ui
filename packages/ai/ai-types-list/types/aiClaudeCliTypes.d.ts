// md5:61a1d1aff62bd0c91c0ec1b5df67a24d true
/** Metadata descriptor for Claude Code CLI (`claude`) @keywords claude, cli, descriptor, metadata */
export declare const AI_CLAUDE_CLI_DESCRIPTOR: AiCliDescriptor;
/** Raw token usage metrics returned by Claude Code CLI @keywords claude, usage, tokens, metrics */
export type AiClaudeCliUsage = {
    /** Non-cached input tokens count */
    input_tokens?: number;
    output_tokens?: number;
    cache_read_input_tokens?: number;
    cache_creation_input_tokens?: number;
};
/** JSON result envelope from `claude --output-format json` or `result` stream events @keywords claude, result, payload, json */
export type AiClaudeCliResultPayload = {
    /** Event type (`'result'`) */
    type?: string;
    /** Result subtype (e.g. `'success'`, `'error_during_execution'`, `'error_max_turns'`) */
    subtype?: string;
    is_error?: boolean;
    /** Generated response text or error message */
    result?: string;
    session_id?: string;
    usage?: AiClaudeCliUsage;
};
/** Incremental content delta payload nested inside Claude `stream_event` @keywords claude, stream, delta */
export type AiClaudeCliStreamDelta = {
    /** Delta kind (e.g. `'text_delta'`) */
    type?: string;
    text?: string;
};
/** Nested Anthropic SSE event payload inside Claude `stream_event` @keywords claude, stream, sse, event */
export type AiClaudeCliStreamInnerEvent = {
    /** Inner SSE event type (e.g. `'content_block_delta'`) */
    type?: string;
    delta?: AiClaudeCliStreamDelta;
};
/** Single NDJSON event emitted by `claude --output-format stream-json --verbose --include-partial-messages` @keywords claude, stream, ndjson, event */
export type AiClaudeCliStreamEvent = {
    /** Event type (`'system'`, `'stream_event'`, `'assistant'`, `'user'`, `'result'`) */
    type?: string;
    /** Event subtype (e.g. `'init'`, `'success'`) */
    subtype?: string;
    session_id?: string;
    /** Whether a terminal `result` event indicates an error */
    is_error?: boolean;
    /** Final result text in terminal `result` events */
    result?: string;
    /** Token usage metrics in terminal `result` events */
    usage?: AiClaudeCliUsage;
    /** Nested Anthropic SSE event for `type === 'stream_event'` */
    event?: AiClaudeCliStreamInnerEvent;
};