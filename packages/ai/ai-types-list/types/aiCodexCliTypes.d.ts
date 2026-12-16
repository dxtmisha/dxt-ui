// md5:e6687fd615b965dcaea810182e3406ff true
/** Metadata descriptor for OpenAI Codex CLI (`codex`). @keywords codex, descriptor, cli */
export declare const AI_CODEX_CLI_DESCRIPTOR: AiCliDescriptor;
/** Token usage metrics returned by OpenAI Codex CLI. @keywords codex, usage, tokens */
export type AiCodexCliUsage = {
    input_tokens?: number;
    cached_input_tokens?: number;
    output_tokens?: number;
};
/** Item payload in Codex `item.started`, `item.updated`, or `item.completed` events. @keywords codex, item, event */
export type AiCodexCliItem = {
    id?: string;
    /** Item kind (e.g. `'agent_message'`, `'reasoning'`, `'command_execution'`). */
    type?: string;
    text?: string;
};
export type AiCodexCliTurnError = {
    message?: string;
};
/** NDJSON event emitted by `codex exec --json`. @keywords codex, ndjson, event, stream */
export type AiCodexCliStreamEvent = {
    /** Event type (`'thread.started'`, `'turn.started'`, `'item.completed'`, `'turn.completed'`, `'turn.failed'`, `'error'`). */
    type?: string;
    thread_id?: string;
    item?: AiCodexCliItem;
    usage?: AiCodexCliUsage;
    error?: AiCodexCliTurnError;
    message?: string;
};