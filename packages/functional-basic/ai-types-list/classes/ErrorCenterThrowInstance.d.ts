// md5:608eb798c07832619a2eb18ff97065b3 true
/** Dispatches errors to ErrorCenter and throws an ErrorCenterError. @keywords error throw dispatch wrapper */
export declare class ErrorCenterThrowInstance {
    /** Creates an ErrorCenterThrowInstance wrapper. @keywords constructor init */
    constructor(errorCenter?: ErrorCenterInstance);
    /** Handles a caught error without duplicate reporting and throws an ErrorCenterError. @keywords handle catch error cause throw */
    handle<D = unknown>(cause: ErrorCenterCauseItem<D>, error?: unknown, options?: ErrorOptions): never;
    /** Dispatches an error cause to ErrorCenter and throws an ErrorCenterError. @keywords on trigger report error throw */
    on<D = unknown>(cause: ErrorCenterCauseItem<D>, options?: ErrorOptions): never;
}