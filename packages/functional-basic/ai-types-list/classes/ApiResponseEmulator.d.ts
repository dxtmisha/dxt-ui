// md5:ebca15b74dd97c47602d98e371f93ab6 true
/** Static registry of API response emulators for testing and mocking. @keywords api, mock, emulator, registry, test */
export declare class ApiResponseEmulator {
    /** Checks whether at least one emulator is registered. @keywords is_active, has_emulators, status */
    static isActive(): boolean;
    /** Checks whether an emulator with the given identifier exists. @keywords exists, contains, check */
    static has(id: string): boolean;
    /** Returns an emulator item by its unique identifier. @keywords get_emulator, find, lookup */
    static get(id: string): ApiResponseEmulatorItem | undefined;
    /** Returns a list of all registered emulator items. @keywords list, all_emulators, get_all */
    static getList(): ApiResponseEmulatorList;
    /** Returns a JSON-serializable summary of a registered emulator by ID. @keywords info, metadata, summary */
    static getInfo(id: string): ApiResponseEmulatorInfo | undefined;
    /** Returns JSON-serializable summaries of all registered emulators. @keywords info_list, all_summaries, metadata */
    static getInfoList(): ApiResponseEmulatorInfo[];
    /** Returns the API response item with a lazy response resolver for the given emulator ID. @keywords get_response, mock_response, resolve */
    static getResponse(id: string): ApiResponseItem | undefined;
    /** Returns all registered API response items. @keywords response_list, all_responses, mock_items */
    static getResponseList(): ApiResponseItem[];
    /** Sets or resets the active response code for an emulator. @keywords set_response, select_code, activate */
    static setResponse(id: string, code?: string): boolean;
    /** Sets active response codes for multiple emulators simultaneously. @keywords batch_set, set_responses, active_map */
    static setResponses(responses: ApiResponseEmulatorActiveMap): boolean;
    /** Adds or replaces one or more API response emulators. @keywords add, register, insert */
    static add(item: ApiResponseEmulatorItem | ApiResponseEmulatorList): void;
    /** Adds or overrides a named response for an emulator and activates it. @keywords add_response, override, activate */
    static addResponse(id: string, code: string, response: ApiResponseItem['response']): boolean;
    /** Adds or overrides multiple named responses for an existing emulator. @keywords add_responses, batch_add, mock_variants */
    static addResponses(id: string, responses: ApiResponseEmulatorResponses): boolean;
    /** Removes an emulator and its active response selection by ID. @keywords remove, delete, unregister */
    static remove(id: string): boolean;
    /** Clears all registered emulators and active response selections. @keywords reset, clear_all, purge */
    static reset(): void;
    /** Clears all active response code overrides while keeping emulators registered. @keywords reset_active, default_responses, clear_overrides */
    static resetActive(): void;
    /** Exposes emulator control methods on the global window object in browser environments. @keywords register_window, global_hook, devtools */
    static registerWindow(key?: string): void;
}