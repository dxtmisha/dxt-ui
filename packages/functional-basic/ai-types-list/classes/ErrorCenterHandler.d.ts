// md5:083c177045a8cd0481ccbf6e7ae77d9a true
/** Manages and triggers grouped and global error handlers @keywords error handler manager group callback */
export declare class ErrorCenterHandler {
    /** Initializes handler registry and console logging configuration @keywords constructor init handlers console */
    constructor(handlers?: ErrorCenterHandlerList, isConsole?: ErrorCenterHandlerIsConsole);
    /** Retrieves registered handlers for the specified error group @keywords get handlers group */
    get(group?: ErrorCenterGroup): ErrorCenterHandlerItem | undefined;
    /** Checks whether any handlers exist for the specified group @keywords has check handlers group */
    has(group?: ErrorCenterGroup): boolean;
    /** Sets the console output flag or filter predicate @keywords set console logging filter */
    setIsConsole(isConsole: ErrorCenterHandlerIsConsole): this;
    /** Registers a handler callback for a specific error group @keywords add register handler group */
    add(group: ErrorCenterGroup, handler: ErrorCenterHandlerCallback): this;
    /** Registers a global callback invoked on any error @keywords add global callback any error */
    addCallback(callback: ErrorCenterHandlerCallback): this;
    /** Registers multiple group-based error handlers from a list @keywords add list handlers batch */
    addList(handlers: ErrorCenterHandlerList): this;
    /** Removes a specific handler or all handlers for a group @keywords remove delete handler group */
    remove(group?: ErrorCenterGroup, handler?: ErrorCenterHandlerCallback): this;
    /** Unregisters a global error callback @keywords remove delete global callback */
    removeCallback(callback: ErrorCenterHandlerCallback): this;
    /** Clears all registered group handlers and global callbacks @keywords reset clear handlers callbacks */
    reset(): this;
    /** Triggers matching group and global handlers and logs to console @keywords trigger emit on error log console */
    on(cause: ErrorCenterCauseItem): this;
}