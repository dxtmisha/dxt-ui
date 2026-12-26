// md5:ced8bf9ff674ca26e8d86d98da454ee8 true
export type RegistryGroup = string;
export type RegistryId = string;
export type RegistryChangeAction = 'add' | 'addList' | 'remove' | 'removeByGroup' | 'reset';
/** Callback invoked when registry entries change. @keywords registry change callback */
export type RegistryChangeCallback = (action: RegistryChangeAction) => void;
/** Entry stored in the registry. @keywords registry item entry */
export interface RegistryItem<Data = Record<string, unknown>, Result = unknown> {
    id: RegistryId;
    group: RegistryGroup;
    /** Active state checker (defaults to true when omitted). */
    isActive?(data?: Data): boolean;
    /** Sorting priority; higher value has higher priority. */
    priority?: number;
    /** Arbitrary data passed to isActive and execute. */
    data?: Data;
    /** Execution function invoked with item data. */
    execute?(data?: Data): Result;
}
export type RegistryList<Data = Record<string, unknown>, Result = unknown> = RegistryItem<Data, Result>[];