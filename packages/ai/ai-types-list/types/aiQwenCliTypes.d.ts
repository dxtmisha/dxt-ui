// md5:431260985a0e69be91291330211655ba true
/** Metadata descriptor for Qwen Code CLI (`qwen`). @keywords qwen, cli, descriptor, metadata */
export declare const AI_QWEN_CLI_DESCRIPTOR: AiCliDescriptor;
/** Raw token usage metrics returned by Qwen Code CLI. @keywords qwen, usage, tokens, metrics */
export type AiQwenCliUsage = {
    input_tokens?: number;
    output_tokens?: number;
    cache_read_input_tokens?: number;
    cache_creation_input_tokens?: number;
};
/** JSON result envelope from `qwen --output-format json` or `result` stream events. @keywords qwen, result, payload, json */
export type AiQwenCliResultPayload = {
    /** Event type (`'result'`). */
    type?: string;
    /** Result subtype (e.g. `'success'`, `'error_during_execution'`, `'error_max_turns'`). */
    subtype?: string;
    is_error?: boolean;
    /** Generated response text or error message. */
    result?: string;
    session_id?: string;
    usage?: AiQwenCliUsage;
};
/** Incremental content delta nested inside Qwen `stream_event`. @keywords qwen, stream, delta */
export type AiQwenCliStreamDelta = {
    /** Delta kind (e.g. `'text_delta'`). */
    type?: string;
    text?: string;
};
/** Nested stream event payload inside Qwen `stream_event`. @keywords qwen, stream, event */
export type AiQwenCliStreamInnerEvent = {
    /** Inner event type (e.g. `'content_block_delta'`). */
    type?: string;
    delta?: AiQwenCliStreamDelta;
};
/** Single NDJSON event emitted by `qwen --output-format stream-json --include-partial-messages`. @keywords qwen, stream, ndjson, event */
export type AiQwenCliStreamEvent = {
    /** Event type (`'system'`, `'stream_event'`, `'assistant'`, `'user'`, `'result'`). */
    type?: string;
    /** Event subtype (e.g. `'init'`, `'success'`). */
    subtype?: string;
    session_id?: string;
    /** Whether a terminal `result` event indicates an error. */
    is_error?: boolean;
    /** Final result text in terminal `result` events. */
    result?: string;
    /** Token usage metrics in terminal `result` events. */
    usage?: AiQwenCliUsage;
    /** Nested stream event when `type === 'stream_event'`. */
    event?: AiQwenCliStreamInnerEvent;
};