// md5:beb2e0465e54f7b7125fb62c92166eb0 true
/** Metadata descriptor for GitHub Copilot CLI (`copilot`). @keywords copilot, cli, descriptor */
export declare const AI_COPILOT_CLI_DESCRIPTOR: AiCliDescriptor;
/** Raw token usage metrics returned by GitHub Copilot CLI. @keywords copilot, usage, tokens */
export type AiCopilotCliUsage = {
    inputTokens?: number;
    outputTokens?: number;
    cacheReadTokens?: number;
    cacheWriteTokens?: number;
    input_tokens?: number;
    output_tokens?: number;
};
/** Event data payload nested inside GitHub Copilot CLI NDJSON events. @keywords copilot, ndjson, event, data */
export type AiCopilotCliEventData = {
    /** Session identifier in `session.start` events. */
    sessionId?: string;
    selectedModel?: string;
    /** Full assistant message text in `assistant.message` events. */
    content?: string;
    /** Incremental text delta in `assistant.message_delta` events. */
    deltaContent?: string;
    /** Error message in `session.error` events. */
    message?: string;
    /** Summary text in `session.task_complete` events. */
    summary?: string;
};
/** Single NDJSON event emitted by `copilot -p ... --output-format json`. @keywords copilot, ndjson, stream, event */
export type AiCopilotCliStreamEvent = {
    id?: string;
    /** Event type: `'session.start'`, `'assistant.message'`, `'assistant.message_delta'`, `'session.task_complete'`, `'session.shutdown'`, `'session.error'`, or `'result'`. */
    type?: string;
    /** ISO-8601 timestamp. */
    timestamp?: string;
    data?: AiCopilotCliEventData;
    /** Process exit code in `result` events. */
    exitCode?: number;
    /** Token usage metrics in `result` or `session.shutdown` events. */
    usage?: AiCopilotCliUsage;
};