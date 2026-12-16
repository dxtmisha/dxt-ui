// md5:27b132761a3c0f0f04f666912668443b true
import type { ModelMessage, OutputInterface } from 'ai';
/** Options for executing a single non-streaming chat turn. @keywords chat, turn, non-stream, options */
export type AiChatNonStreamTurnOptions<TOutput> = {
    /** Pre-flight validator returning an error message when invalid. */
    validate?: () => string | undefined;
    /** Builds the message list passed to `AiRunner.generate()`. */
    createMessages: () => ModelMessage[];
    /** Commits the completed turn result to `AiMessages`. */
    onCommit: (result: AiGenerateResult<TOutput>) => void;
    output?: OutputInterface<TOutput>;
    /** Pre-request hook (e.g. image compression). */
    onBeforeRequest?: () => Promise<void>;
    exitOnError: boolean;
    abortSignal?: AbortSignal;
};
/** Options for executing a single streaming chat turn. @keywords chat, turn, stream, options */
export type AiChatStreamTurnOptions = {
    /** Pre-flight validator returning an error message when invalid. */
    validate?: () => string | undefined;
    /** Builds the message list passed to `AiRunner`. */
    createMessages: () => ModelMessage[];
    /** Commits completed or partial turn text and metadata to `AiMessages`. */
    onCommit: (fullText: string, responseMessages?: ModelMessage[], meta?: AiMessageMeta) => void;
    /** Pre-request hook (e.g. image compression). */
    onBeforeRequest?: () => Promise<void>;
    abortSignal?: AbortSignal;
};
/** Stateful multi-turn AI chat client extending `AiBase` with history, structured output, streaming, message editing, concurrency control, serialization, and cancellation. @keywords chat, multi-turn, conversation, stream, structured-output, history, AiChat */
export declare class AiChat extends AiBase {
    /** Initializes chat configuration, optional history, concurrency policy, partial-abort behavior, and callbacks. @keywords constructor, init, config, chat */
    constructor(config?: AiChatConfigOptions);
    /** Checks whether partial streamed text is committed to history on abort. @keywords partial, abort, commit, stream */
    isCommitPartialOnAbort(): boolean;
    /** Checks whether any chat generation or stream request is currently active. @keywords generating, active, status, busy */
    isGenerating(): boolean;
    /** Returns a shallow copy of the registered lifecycle callbacks. @keywords callbacks, hooks, lifecycle */
    getCallbacks(): AiChatCallbacks;
    /** Returns the active concurrency policy for overlapping chat requests. @keywords concurrency, policy, queue, reject, abort-previous */
    getConcurrency(): AiChatConcurrency;
    /** Returns the `AiChatLifecycle` manager controlling status, concurrency, and abort controllers. @keywords lifecycle, manager, status, abort */
    getLifecycle(): AiChatLifecycle;
    /** Returns the `AiMessages` history manager for reading, adding, trimming, and resetting messages. @keywords messages, history, conversation */
    getMessages(): AiMessages;
    /** Returns the current chat lifecycle status (`'idle'`, `'loading'`, `'streaming'`, or `'error'`). @keywords status, state, lifecycle */
    getStatus(): AiChatStatus;
    /** Replaces registered lifecycle callbacks. @keywords callbacks, hooks, lifecycle, set */
    setCallbacks(callbacks?: AiChatCallbacks): this;
    /** Enables or disables committing partial streamed assistant text when aborted. @keywords partial, abort, commit, stream */
    setCommitPartialOnAbort(commitPartialOnAbort: boolean): this;
    /** Sets the concurrency policy for overlapping requests (`'reject'`, `'abort-previous'`, `'queue'`, or `'allow'`). @keywords concurrency, policy, queue, set */
    setConcurrency(concurrency: AiChatConcurrency): this;
    /** Clears system prompt, input attachments (`images`, `files`, `contents`), and message history. @keywords reset, clear, history, attachments */
    reset(): this;
    /** Clears conversation message history while preserving system prompt, tools, and configuration. @keywords reset, clear, messages, history */
    resetMessages(): this;
    /** Aborts all currently active `send*()`, `regenerate*()`, and `editMessage*()` requests. @keywords abort, cancel, stop, signal */
    abort(reason?: unknown): this;
    /** Edits a past `'user'` message at `index`, truncates subsequent turns on success, and generates a new reply. @keywords edit, message, regenerate, branch */
    editMessage(index: number, contents: string, exitOnError?: boolean, abortSignal?: AbortSignal): Promise<string>;
    /** Edits a past `'user'` message at `index` and returns full `AiGenerateResult`, atomically updating history on success. @keywords edit, message, result, atomic */
    editMessageResult(index: number, contents: string, exitOnError?: boolean, abortSignal?: AbortSignal): Promise<AiGenerateResult>;
    /** Streams a regenerated reply after editing a past `'user'` message at `index`, committing the updated branch on completion. @keywords edit, message, stream, async-generator */
    editMessageStream(index: number, contents: string, abortSignal?: AbortSignal): AsyncGenerator<string>;
    /** Restores conversation history, optional system prompt, and cumulative token usage from an `AiChatSnapshot`. @keywords deserialize, restore, snapshot, fromJSON */
    fromJSON(snapshot: AiChatSnapshot): this;
    /** Regenerates the assistant reply for the latest user message, atomically replacing trailing responses on success. @keywords regenerate, retry, reply */
    regenerate(exitOnError?: boolean, abortSignal?: AbortSignal): Promise<string>;
    /** Streams typed generation events (`text`, `reasoning`, `tool-call`, `tool-result`, `error`, `finish`) while regenerating the latest reply. @keywords regenerate, full-stream, events, async-generator */
    regenerateFullStream(abortSignal?: AbortSignal): AsyncGenerator<AiStreamEvent>;
    /** Regenerates the latest assistant reply and returns full `AiGenerateResult`, leaving history untouched on failure or abort. @keywords regenerate, result, retry */
    regenerateResult(exitOnError?: boolean, abortSignal?: AbortSignal): Promise<AiGenerateResult>;
    /** Streams a regenerated assistant reply for the latest user message, replacing trailing responses on completion or partial abort. @keywords regenerate, stream, async-generator */
    regenerateStream(abortSignal?: AbortSignal): AsyncGenerator<string>;
    /** Sends a user message, commits the turn to `AiMessages` on success, clears per-turn attachments, and returns reply text. @keywords send, message, chat, prompt */
    send(contents?: string, exitOnError?: boolean, abortSignal?: AbortSignal): Promise<string>;
    /** Streams typed generation events (`text`, `reasoning`, `tool-call`, `tool-result`, `error`, `finish`) for a user message and commits on completion. @keywords send, full-stream, events, async-generator */
    sendFullStream(contents?: string, abortSignal?: AbortSignal): AsyncGenerator<AiStreamEvent>;
    /** Sends a user message and generates a schema-validated object, committing the turn to `AiMessages` on success. @keywords send, object, schema, structured-output, json */
    sendObject<TOutput = Record<string, unknown>>(schema: AiObjectSchema<TOutput>, contents?: string, exitOnError?: boolean, abortSignal?: AbortSignal): Promise<TOutput | undefined>;
    /** Sends a user message and generates a schema-validated object, returning full `AiGenerateResult<TOutput>` and committing on success. @keywords send, object, result, schema, structured-output */
    sendObjectResult<TOutput = Record<string, unknown>>(schema: AiObjectSchema<TOutput>, contents?: string, exitOnError?: boolean, abortSignal?: AbortSignal): Promise<AiGenerateResult<TOutput>>;
    /** Sends a user message and returns full `AiGenerateResult`, committing the turn to `AiMessages` and clearing attachments on success. @keywords send, result, usage, tools */
    sendResult(contents?: string, exitOnError?: boolean, abortSignal?: AbortSignal): Promise<AiGenerateResult>;
    /** Streams an assistant reply, committing the completed turn (or partial text if `commitPartialOnAbort` is enabled) and clearing attachments. @keywords send, stream, text, async-generator */
    sendStream(contents?: string, abortSignal?: AbortSignal): AsyncGenerator<string>;
    /** Exports system prompt, message entries, history limits, and cumulative token usage as a JSON-serializable `AiChatSnapshot`. @keywords serialize, export, snapshot, toJSON, persistence */
    toJSON(): AiChatSnapshot;
}