// md5:7bc4b62604cfc0ae5648ebffff99add5 true
/** Linked AbortController and listener cleanup handle. @keywords abort controller cleanup */
export type AiLinkedAbortController = {
    /** AbortController aborted when any source signal aborts. */
    controller: AbortController;
    /** Detaches all abort listeners from source signals. */
    cleanup: () => void;
};
/** Links optional AbortSignals to an AbortController, propagating abort reasons and returning a cleanup callback. @keywords abort signal link controller cleanup */
export declare function linkAbortSignals(signals: ReadonlyArray<AbortSignal | null | undefined>, controller?: AbortController): AiLinkedAbortController;