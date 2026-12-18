// md5:4eaed42b311c5604da5da7dd4433d1a9 true
/** Static registry of API response emulators for testing, shared across SSR requests without per-request isolation. @keywords api, emulator, mock, response, registry, testing, ssr */
export declare class ApiResponseEmulator {
    /** Checks whether at least one emulator is registered. @keywords active, registered, check, emulator */
    static isActive(): boolean;
    /** Checks whether an emulator with the given ID exists. @keywords has, exists, check, id, emulator */
    static has(id: string): boolean;
    /** Returns an emulator item by its ID, or undefined if not found. @keywords get, find, emulator, id */
    static get(id: string): ApiResponseEmulatorItem | undefined;
    /** Returns a list of all registered emulator items. @keywords list, all, emulators */
    static getList(): ApiResponseEmulatorList;
    /** Returns a JSON-serializable summary of a registered emulator by ID, or undefined if not found. @keywords info, summary, serializable, json, emulator, id */
    static getInfo(id: string): ApiResponseEmulatorInfo | undefined;
    /** Returns JSON-serializable summaries of all registered emulators including active and available response codes. @keywords info, list, summary, serializable, json, codes */
    static getInfoList(): ApiResponseEmulatorInfo[];
    /** Returns the API response item for an emulator ID with a lazy resolver for the active or default response code. @keywords response, get, resolver, active, default, id */
    static getResponse(id: string): ApiResponseItem | undefined;
    /** Returns a list of all registered API response items. @keywords response, list, all */
    static getResponseList(): ApiResponseItem[];
    /** Sets or clears (when code is undefined) the active response code for an emulator; reports an error via ErrorCenter and returns false if not found. @keywords set, response, active, code, override, errorcenter */
    static setResponse(id: string, code?: string): boolean;
    /** Sets or resets active response codes for multiple emulators; returns true if all updates succeed. @keywords set, batch, responses, active, map, reset */
    static setResponses(responses: ApiResponseEmulatorActiveMap): boolean;
    /** Registers one or more API response emulators, replacing any existing entry with the same ID. @keywords add, register, replace, emulator */
    static add(item: ApiResponseEmulatorItem | ApiResponseEmulatorList): void;
    /** Adds or overrides a named response for an existing emulator and activates it; reports an error via ErrorCenter and returns false if missing. @keywords add, override, response, activate, code, errorcenter */
    static addResponse(id: string, code: string, response: ApiResponseItem['response']): boolean;
    /** Adds or overrides named responses for an existing emulator; reports an error via ErrorCenter and returns false if missing. @keywords add, override, responses, batch, errorcenter */
    static addResponses(id: string, responses: ApiResponseEmulatorResponses): boolean;
    /** Removes an emulator and its active response selection by ID; returns true if removed. @keywords remove, delete, emulator, id */
    static remove(id: string): boolean;
    /** Clears all registered emulators and active response selections. @keywords reset, clear, all, emulators */
    static reset(): void;
    /** Clears all active response overrides while keeping registered emulators intact. @keywords reset, active, clear, overrides */
    static resetActive(): void;
    /** Exposes emulator control methods on the global window object in DOM environments. @keywords register, window, global, dom, debug */
    static registerWindow(key?: string): void;
}