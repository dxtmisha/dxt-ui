// md5:4d264352e5a15d118ce5d3eef42c5656 true
/** Manages API request status, response data, errors, and status codes @keywords api status request response error */
export declare class ApiStatus {
    /** Gets the last status item data @keywords get status item */
    get(): ApiStatusItem | undefined;
    /** Sets the status item data @keywords set status item */
    set(data: ApiStatusItem): this;
    /** Gets the execution status code from the response @keywords get code status */
    getCode(): string | undefined;
    /** Gets the script execution error message @keywords get error message */
    getError(): string | undefined;
    /** Gets the message from the last request @keywords get message */
    getMessage(): string;
    /** Gets the data from the last response @keywords get response data */
    getResponse<T = unknown>(): T | undefined;
    /** Gets the HTTP execution status code @keywords get http status code */
    getStatus(): number | undefined;
    /** Gets the execution status text @keywords get status text */
    getStatusText(): string | undefined;
    /** Gets the last status type @keywords get status type */
    getStatusType(): ApiStatusType | undefined;
    /** Sets the error message @keywords set error */
    setError(error?: string): this;
    /** Sets the last execution status code @keywords set last code */
    setLastCode(code?: string): this;
    /** Sets the message from the last request @keywords set last message */
    setLastMessage(message?: string): this;
    /** Sets the last response data, extracting status/message from objects and clearing absent fields @keywords set last response extract status */
    setLastResponse(response?: unknown): this;
    /** Sets the last status type @keywords set last status type */
    setLastStatus(status?: ApiStatusType): this;
    /** Sets the status code and optional status text while resetting any prior error @keywords set status code text reset error */
    setStatus(status?: number, statusText?: string): this;
    /** Resets all status item data @keywords reset clear status */
    reset(): this;
}