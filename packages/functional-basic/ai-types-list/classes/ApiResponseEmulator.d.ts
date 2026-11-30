// md5:56a00bb8a69e1a17a5ae708320311f7c true
/** Static registry of API response emulators for testing, shared globally across SSR. @keywords api mock emulator registry testing */
export declare class ApiResponseEmulator {
    /** Checks whether at least one emulator is registered. @keywords is active status */
    static isActive(): boolean;
    /** Checks whether an emulator exists by its identifier. @keywords has exists id */
    static has(id: string): boolean;
    /** Returns an emulator item by its unique identifier. @keywords get find emulator */
    static get(id: string): ApiResponseEmulatorItem | undefined;
    /** Returns a list of all registered emulator items. @keywords list all emulators */
    static getList(): ApiResponseEmulatorList;
    /** Returns the active response item for an emulator ID, falling back to default. @keywords active response default */
    static getResponse(id: string): ApiResponseItem | undefined;
    /** Returns a list of all currently active API response items. @keywords list active responses */
    static getResponseList(): ApiResponseItem[];
    /** Selects the active response for an emulator ID, or resets it when code is undefined. @keywords set select response code */
    static setResponse(id: string, code?: string): void;
    /** Adds or replaces one or more API response emulators in the registry. @keywords add register emulator */
    static add(item: ApiResponseEmulatorItem | ApiResponseEmulatorList): void;
    /** Removes an emulator and its active response selection by identifier. @keywords remove delete unregister */
    static remove(id: string): void;
    /** Clears all registered emulators and active response selections. @keywords reset clear all */
    static reset(): void;
}