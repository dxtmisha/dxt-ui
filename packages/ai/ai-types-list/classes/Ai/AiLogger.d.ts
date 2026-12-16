// md5:43d29e19c3f00d5fb8d8d407cbafdea3 true
/** Manages AI diagnostic logging using AiConfig settings and custom output handlers @keywords logger, logging, diagnostics, AiConfig */
export declare class AiLogger {
    /** Binds AiLogger to an AiConfig instance @keywords constructor, initialization, AiConfig */
    constructor(config: AiConfig);
    /** Logs an error message with optional arguments if logging is enabled @keywords error, log, diagnostics */
    error(message: string, ...args: unknown[]): void;
    /** Logs an informational message with optional arguments if logging is enabled @keywords log, info, diagnostics */
    log(message: string, ...args: unknown[]): void;
}