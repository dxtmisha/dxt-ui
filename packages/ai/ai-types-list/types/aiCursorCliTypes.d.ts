// md5:30bd16afc360f6a2f3c59cdb1958cca2 true
/** Metadata descriptor for Cursor Agent CLI (`agent`) @keywords cursor, cli, descriptor, agent */
export declare const AI_CURSOR_CLI_DESCRIPTOR: AiCliDescriptor;
/** Raw token usage metrics returned by Cursor Agent CLI @keywords cursor, cli, tokens, usage */
export type AiCursorCliUsage = {
    input_tokens?: number;
    output_tokens?: number;
    cache_read_input_tokens?: number;
    cache_creation_input_tokens?: number;
};
/** JSON result envelope from `agent --output-format json` or `result` stream events @keywords cursor, cli, result, json */
export type AiCursorCliResultPayload = {
    type?: string;
    subtype?: string;
    is_error?: boolean;
    result?: string;
    session_id?: string;
    usage?: AiCursorCliUsage;
};
export type AiCursorCliMessageContentPart = {
    type?: string;
    text?: string;
};
export type AiCursorCliAssistantMessage = {
    role?: string;
    content?: AiCursorCliMessageContentPart[] | string;
};
export type AiCursorCliStreamDelta = {
    type?: string;
    text?: string;
};
export type AiCursorCliStreamInnerEvent = {
    type?: string;
    delta?: AiCursorCliStreamDelta;
};
/** Single NDJSON event emitted by `agent --output-format stream-json --stream-partial-output` @keywords cursor, cli, stream, ndjson, event */
export type AiCursorCliStreamEvent = {
    /** Event type: `'system' | 'user' | 'thinking' | 'assistant' | 'tool_call' | 'stream_event' | 'result'` */
    type?: string;
    /** Event subtype (e.g. `'init'`, `'success'`) */
    subtype?: string;
    session_id?: string;
    is_error?: boolean;
    result?: string;
    usage?: AiCursorCliUsage;
    /** Payload when `type === 'assistant'` */
    message?: AiCursorCliAssistantMessage;
    /** Nested event when `type === 'stream_event'` */
    event?: AiCursorCliStreamInnerEvent;
};