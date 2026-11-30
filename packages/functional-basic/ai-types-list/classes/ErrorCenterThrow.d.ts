// md5:690b973a78176c921e5fd6efb55368e2 true
/** Static facade for dispatching errors through ErrorCenter and throwing ErrorCenterError. @keywords error facade, error dispatch, error center */
export declare class ErrorCenterThrow {
    /** Returns the ErrorCenterThrowInstance for the active storage context. @keywords get instance, context, error throw instance */
    static getItem(): ErrorCenterThrowInstance;
    /** Handles a caught error without double-reporting ErrorCenterError instances, preserving cause. @keywords handle error, catch error, rethrow */
    static handle<D = unknown>(cause: ErrorCenterCauseItem<D>, error?: unknown, options?: ErrorOptions): never;
    /** Triggers error handling in ErrorCenter and throws an ErrorCenterError. @keywords dispatch error, trigger error, throw */
    static on<D = unknown>(cause: ErrorCenterCauseItem<D>, options?: ErrorOptions): never;
}