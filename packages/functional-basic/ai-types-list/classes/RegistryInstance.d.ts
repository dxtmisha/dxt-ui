// md5:5084ed6af65f6e2632109c4cf0f624c2 true
/** Instance class storing and executing prioritized entries grouped by group and identified by unique id. @keywords registry instance store entries priority group execute */
export declare class RegistryInstance {
    /** Creates a registry instance, optionally seeded with initial entries. @keywords constructor registry instance init */
    constructor(items?: ReadonlyArray<RegistryItem<unknown, unknown>>);
    /** Checks whether an entry with the given id exists and is currently active. @keywords is check active exists id */
    is(id: RegistryId): boolean;
    /** Checks whether an entry with the given id exists in the registry; includes inactive entries by default. @keywords has exists entry id includeInactive */
    has(id: RegistryId, includeInactive?: boolean): boolean;
    /** Checks whether at least one entry exists for the given group. @keywords hasGroup group exists entries */
    hasGroup(group: RegistryGroup, includeInactive?: boolean): boolean;
    /** Returns a registry entry by its unique id. @keywords get entry id lookup */
    get<Data = Record<string, unknown>, Result = unknown>(id: RegistryId, includeInactive?: boolean): RegistryItem<Data, Result> | undefined;
    /** Returns all entries of the given group sorted by descending priority. @keywords getByGroup group entries list priority */
    getByGroup<Data = Record<string, unknown>, Result = unknown>(group: RegistryGroup, includeInactive?: boolean): RegistryItem<Data, Result>[];
    /** Returns a shallow copy of registry entries sorted by descending priority. @keywords getList entries list copy priority */
    getList<Data = Record<string, unknown>, Result = unknown>(includeInactive?: boolean): RegistryItem<Data, Result>[];
    /** Adds an entry or replaces an existing one with the same id, keeping descending priority order. @keywords add entry insert replace priority */
    add<Data = Record<string, unknown>, Result = unknown>(item: RegistryItem<Data, Result>): this;
    /** Registers a callback invoked on every registry change; duplicate references are ignored. @keywords addCallback listener change subscribe */
    addCallback(callback: RegistryChangeCallback): this;
    /** Adds multiple homogeneous entries, replacing matching ids, and sorts once after all updates. @keywords addList batch entries homogeneous replace */
    addList<Data = Record<string, unknown>, Result = unknown>(items: ReadonlyArray<RegistryItem<Data, Result>>): this;
    /** Adds multiple heterogeneous entries, replacing matching ids, and sorts once after all updates. @keywords addList batch entries heterogeneous replace */
    addList(items: ReadonlyArray<RegistryItem<unknown, unknown>>): this;
    /** Removes an entry from the registry by its unique id. @keywords remove delete entry id */
    remove(id: RegistryId): this;
    /** Removes all entries belonging to the given group. @keywords removeByGroup delete group entries */
    removeByGroup(group: RegistryGroup): this;
    /** Unregisters a previously registered change callback. @keywords removeCallback listener unsubscribe change */
    removeCallback(callback: RegistryChangeCallback): this;
    /** Removes all entries while keeping registered change callbacks. @keywords reset clear entries keep callbacks */
    reset(): this;
    /** Executes the active entry with the given id, passing its `data` to `execute`; returns `undefined` when missing, inactive, or without `execute`. @keywords execute run entry id data */
    execute<Result = unknown>(id: RegistryId): Result | undefined;
    /** Executes all active entries of the group in descending priority order, skipping entries without `execute`. @keywords executeByGroup run group entries priority batch */
    executeByGroup<Result = unknown>(group: RegistryGroup): Result[];
}