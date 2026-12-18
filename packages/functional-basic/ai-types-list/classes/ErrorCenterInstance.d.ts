// md5:4b31ba6471e1906e0e641490e5582fe9 true
/** Manages error cause storage and error handling within an instance. @keywords error, center, instance, storage, handler */
export declare class ErrorCenterInstance {
    /** Initializes an ErrorCenterInstance with optional initial causes and handler. @keywords constructor, init, causes, handler */
    constructor(causes?: ErrorCenterCauseList, handler?: ErrorCenterHandler);
    /** Retrieves an error cause by code and optional group. @keywords get, cause, code, group */
    get(code: string, group?: ErrorCenterGroup): ErrorCenterCauseItem | undefined;
    /** Checks whether an error cause exists for the given code and optional group. @keywords has, exists, cause, code, group */
    has(code: string, group?: ErrorCenterGroup): boolean;
    /** Returns the associated error handler instance. @keywords get, handler */
    getHandler(): ErrorCenterHandler;
    /** Sets the console output flag or filter function on the handler. @keywords console, logging, filter, handler */
    setIsConsole(isConsole: ErrorCenterHandlerIsConsole): this;
    /** Adds a single error cause to the storage. @keywords add, cause, storage */
    add(cause: ErrorCenterCauseItem): this;
    /** Registers a global callback executed on any error. @keywords add, callback, global, error */
    addCallback(callback: ErrorCenterHandlerCallback): this;
    /** Registers an error handler callback for a target group. @keywords add, handler, group, callback */
    addHandler(group: ErrorCenterGroup, handler: ErrorCenterHandlerCallback): this;
    /** Registers multiple error handlers from a list. @keywords add, handlers, list, batch */
    addHandlerList(handlers: ErrorCenterHandlerList): this;
    /** Adds multiple error causes to the storage. @keywords add, causes, list, batch */
    addList(causes: ErrorCenterCauseList): this;
    /** Removes an error cause from storage by code and optional group. @keywords remove, delete, cause, code, group */
    remove(code: string, group?: ErrorCenterGroup): this;
    /** Removes a registered global error callback. @keywords remove, delete, callback, global */
    removeCallback(callback: ErrorCenterHandlerCallback): this;
    /** Removes a specific handler or all handlers for a group. @keywords remove, delete, handler, group */
    removeHandler(group?: ErrorCenterGroup, handler?: ErrorCenterHandlerCallback): this;
    /** Resets all registered handlers and global callbacks. @keywords reset, clear, handlers, callbacks */
    reset(): this;
    /** Merges the provided error cause with matching stored cause data. @keywords assign, merge, cause */
    assign<D = unknown>(cause: ErrorCenterCauseItem<D>): ErrorCenterCauseItem<D>;
    /** Triggers error handling for the given error cause. @keywords trigger, emit, on, error, handle */
    on(cause: ErrorCenterCauseItem): this;
}