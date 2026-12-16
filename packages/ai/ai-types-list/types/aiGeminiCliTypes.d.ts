// md5:140f670c0ad12824a226e52dcb8d56f2 true
/** Metadata descriptor for Google Gemini CLI (`gemini`) @keywords gemini cli descriptor */
export declare const AI_GEMINI_CLI_DESCRIPTOR: AiCliDescriptor;
/** Token usage breakdown inside `stats.tokens` or `stats.models[model].tokens` @keywords gemini token stats */
export type AiGeminiCliTokenStats = {
    /** Prompt input tokens count */
    prompt?: number;
    /** Generated output tokens count */
    candidates?: number;
    total?: number;
    /** Cached input tokens count */
    cached?: number;
    /** Reasoning tokens count */
    thoughts?: number;
};
export type AiGeminiCliModelStats = {
    tokens?: AiGeminiCliTokenStats;
};
/** Telemetry and token usage statistics returned by Gemini CLI @keywords gemini telemetry stats */
export type AiGeminiCliStats = {
    /** Input tokens in stream-json `result` events */
    input_tokens?: number;
    /** Output tokens in stream-json `result` events */
    output_tokens?: number;
    /** Total tokens in stream-json `result` events */
    total_tokens?: number;
    /** Cached input tokens in stream-json `result` events */
    cached?: number;
    /** Aggregated token counts in JSON output */
    tokens?: AiGeminiCliTokenStats;
    /** Per-model token statistics in JSON output */
    models?: Record<string, AiGeminiCliModelStats>;
    duration_ms?: number;
    latencyMs?: number;
};
export type AiGeminiCliError = {
    type?: string;
    message?: string;
    code?: string | number;
};
/** JSON result envelope returned by `gemini --output-format json` @keywords gemini json payload */
export type AiGeminiCliJsonPayload = {
    session_id?: string;
    response?: string;
    stats?: AiGeminiCliStats;
    error?: AiGeminiCliError;
};
/** Single NDJSON event emitted by `gemini --output-format stream-json` @keywords gemini stream ndjson event */
export type AiGeminiCliStreamEvent = {
    /** Event type (`'init'`, `'message'`, `'tool_use'`, `'tool_result'`, `'error'`, `'result'`) */
    type?: string;
    session_id?: string;
    sessionId?: string;
    model?: string;
    /** Author role (`'assistant'` or `'user'`) */
    role?: string;
    /** Message text content or incremental delta */
    content?: string;
    /** Whether `content` is an incremental delta */
    delta?: boolean;
    /** Terminal execution status (`'success'` or `'error'`) */
    status?: string;
    /** Final response text in `result` events */
    response?: string;
    stats?: AiGeminiCliStats;
    error?: AiGeminiCliError;
    message?: string;
    /** Severity level in `error` events (`'warning'` or `'error'`) */
    severity?: string;
};