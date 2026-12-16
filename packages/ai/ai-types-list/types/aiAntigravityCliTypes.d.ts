// md5:03dc0b5288cc7b6b9ec1a5c23ffd5f15 true
/** Metadata descriptor for Google Antigravity CLI (`agy`) @keywords antigravity, agy, cli, descriptor */
export declare const AI_ANTIGRAVITY_CLI_DESCRIPTOR: AiCliDescriptor;
/** Raw token usage metrics returned by Antigravity CLI @keywords antigravity, usage, tokens */
export type AiAntigravityCliUsage = {
    input_tokens?: number;
    output_tokens?: number;
    /** Reasoning/thinking tokens count */
    thinking_tokens?: number;
    /** Cache read tokens count */
    cache_read_tokens?: number;
    total_tokens?: number;
};
/** JSON result envelope returned by `agy --output-format json` or `result` stream events @keywords antigravity, result, json, payload */
export type AiAntigravityCliResultPayload = {
    /** Session conversation identifier */
    conversation_id?: string;
    /** Execution status (e.g. `'SUCCESS'`) */
    status?: string;
    /** Generated response text */
    response?: string;
    usage?: AiAntigravityCliUsage;
};
/** Single NDJSON event emitted by `agy --output-format stream-json` @keywords antigravity, stream, ndjson, event */
export type AiAntigravityCliStreamEvent = {
    /** Event kind (`'init'`, `'step_update'`, `'result'`) */
    event?: string;
    /** Session conversation identifier */
    conversation_id?: string;
    /** Incremental step update payload */
    step_update?: {
        /** Step category (e.g. `'agent_response'`) */
        step_type?: string;
        /** Incremental text chunk */
        text_delta?: string;
    };
    result?: AiAntigravityCliResultPayload;
};