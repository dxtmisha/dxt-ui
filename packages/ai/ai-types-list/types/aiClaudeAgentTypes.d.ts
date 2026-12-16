// md5:dd9eb7c22530515794ce66b189676b49 true
/** Configuration options for `@anthropic-ai/claude-agent-sdk` (`AiClaudeAgent` / `aiProviderClaudeAgent`). @keywords claude agent sdk options config */
export type AiClaudeAgentOptions = {
    /** Anthropic API key forwarded to `env.ANTHROPIC_API_KEY`. */
    apiKey?: string;
    /** Working directory for agent execution. */
    cwd?: string;
    /** Additional environment variables merged with `process.env`. */
    env?: Record<string, string | undefined>;
    /** Permission mode (e.g. `'default'`, `'acceptEdits'`, `'bypassPermissions'`). */
    permissionMode?: string;
    /** Allow bypassing permission prompts. */
    allowDangerouslySkipPermissions?: boolean;
    /** Include partial streaming message events. */
    includePartialMessages?: boolean;
    /** Maximum number of agentic turns. */
    maxTurns?: number;
    allowedTools?: string[];
    disallowedTools?: string[];
    /** Additional SDK query options. */
    [key: string]: unknown;
};
/** Minimal structural shape of a message yielded by `@anthropic-ai/claude-agent-sdk` `query()`. @keywords claude agent message stream result */
export type AiClaudeAgentMessage = {
    /** Message type (`'system'`, `'stream_event'`, `'assistant'`, `'user'`, `'result'`). */
    type?: string;
    /** Message subtype (e.g. `'init'`, `'success'`, `'error_during_execution'`). */
    subtype?: string;
    session_id?: string;
    /** Whether a `result` message indicates an error. */
    is_error?: boolean;
    /** Final text result in `result` messages. */
    result?: string;
    errors?: string[];
    usage?: AiClaudeCliUsage;
    /** Nested Anthropic SSE event for `type === 'stream_event'`. */
    event?: {
        type?: string;
        /** Incremental delta payload. */
        delta?: {
            type?: string;
            text?: string;
        };
    };
};
/** Function signature for `query()` from `@anthropic-ai/claude-agent-sdk`. @keywords claude agent query function */
export type AiClaudeAgentQueryFn = (params: {
    prompt: string;
    options?: Record<string, unknown>;
}) => AsyncIterable<AiClaudeAgentMessage>;