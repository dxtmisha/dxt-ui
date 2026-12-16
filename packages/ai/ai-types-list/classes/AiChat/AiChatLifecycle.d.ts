// md5:e12e6b915537a4d6b90e693bb4fcca55 true
/** Concurrency execution slot handle returned by `AiChatLifecycle.acquireSlot()` @keywords concurrency slot handle release */
export type AiChatTurnSlot = {
    allowed: boolean;
    signal?: AbortSignal;
    release: () => void;
};
/** Manages active chat generation lifecycle state, concurrency policy, turn queue, and abort controllers @keywords chat lifecycle concurrency status abort queue */
export declare class AiChatLifecycle {
    /** Initializes lifecycle manager with optional concurrency policy (default `'reject'`) @keywords constructor concurrency policy */
    constructor(concurrency?: AiChatConcurrency);
    /** Checks whether at least one chat generation or stream request is active @keywords generating active status */
    isGenerating(): boolean;
    /** Returns active concurrency policy for overlapping requests @keywords get concurrency policy */
    getConcurrency(): AiChatConcurrency;
    /** Returns current chat lifecycle status (`'idle'`, `'loading'`, `'streaming'`, or `'error'`) @keywords get status lifecycle */
    getStatus(): AiChatStatus;
    /** Sets concurrency policy (`'reject'`, `'abort-previous'`, `'queue'`, or `'allow'`) @keywords set concurrency policy */
    setConcurrency(concurrency: AiChatConcurrency): this;
    /** Updates lifecycle status and invokes `onStatusChange` when changed @keywords set status listener change */
    setStatus(status: AiChatStatus, onStatusChange?: (status: AiChatStatus) => void): this;
    /** Aborts all active tracked requests and pending/queued slots @keywords abort cancel requests queue */
    abort(reason?: unknown): this;
    /** Acquires an execution slot according to the configured concurrency policy @keywords acquire slot concurrency queue */
    acquireSlot(): Promise<AiChatTurnSlot>;
    /** Creates a tracked `AbortController` linked to optional source `AbortSignal`s @keywords abort controller signal context */
    createAbortContext(signals?: ReadonlyArray<AbortSignal | null | undefined>): AiLinkedAbortController;
}