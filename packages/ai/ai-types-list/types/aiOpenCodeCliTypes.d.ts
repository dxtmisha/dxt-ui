// md5:f9e484fd57a76f90175ac10b3e4da3cf true
/** Metadata descriptor for OpenCode CLI (`opencode`) @keywords opencode, cli, descriptor */
export declare const AI_OPENCODE_CLI_DESCRIPTOR: AiCliDescriptor;
export type AiOpenCodeCliCacheUsage = {
    read?: number;
    write?: number;
};
/** Token usage metrics in OpenCode CLI `step_finish` events @keywords opencode, tokens, usage, step_finish */
export type AiOpenCodeCliTokens = {
    total?: number;
    /** Non-cached input tokens */
    input?: number;
    output?: number;
    reasoning?: number;
    cache?: AiOpenCodeCliCacheUsage;
};
export type AiOpenCodeCliError = {
    name?: string;
    message?: string;
    data?: {
        message?: string;
    };
};
/** Part payload inside OpenCode CLI `text` or `step_finish` events @keywords opencode, part, stream */
export type AiOpenCodeCliPart = {
    id?: string;
    sessionID?: string;
    messageID?: string;
    /** Part kind (`'text'`, `'step-start'`, `'step-finish'`, `'tool'`) */
    type?: string;
    text?: string;
    /** Step completion reason (`'stop'`, `'tool-calls'`, etc.) */
    reason?: string;
    tokens?: AiOpenCodeCliTokens;
};
/** Single NDJSON event emitted by `opencode run --format json` @keywords opencode, ndjson, stream, event */
export type AiOpenCodeCliStreamEvent = {
    /** Event type (`'step_start'`, `'text'`, `'tool_use'`, `'step_finish'`, `'error'`) */
    type?: string;
    /** Unix timestamp in milliseconds */
    timestamp?: number;
    sessionID?: string;
    part?: AiOpenCodeCliPart;
    error?: AiOpenCodeCliError | string;
    message?: string;
};