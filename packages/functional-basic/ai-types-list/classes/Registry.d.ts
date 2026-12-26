// md5:43651e24a63fdccae1cf981de2777b01 true
/** Process-wide static registry facade for global app settings and executable entries; delegates to a single RegistryInstance singleton. @note Intentionally shared across the entire server process, including SSR requests. @keywords registry global settings singleton facade */
export declare class Registry {
    /** Checks whether an entry exists and is currently active. @keywords exists active check */
    static is(id: RegistryId): boolean;
    /** Checks whether an entry exists; inactive entries are included by default, pass `false` to check only active ones. @keywords exists has entry active */
    static has(id: RegistryId, includeInactive?: boolean): boolean;
    /** Checks whether at least one entry exists for the given group. @keywords group exists has */
    static hasGroup(group: RegistryGroup, includeInactive?: boolean): boolean;
    /** Returns an entry by its unique id. @keywords get find entry id */
    static get<Data = Record<string, unknown>, Result = unknown>(id: RegistryId, includeInactive?: boolean): RegistryItem<Data, Result> | undefined;
    /** Returns all entries of a group, sorted by descending priority. @keywords group list entries priority */
    static getByGroup<Data = Record<string, unknown>, Result = unknown>(group: RegistryGroup, includeInactive?: boolean): RegistryItem<Data, Result>[];
    /** Returns the process-wide RegistryInstance singleton. @keywords instance singleton */
    static getItem(): RegistryInstance;
    /** Returns a shallow copy of all entries, sorted by descending priority. @keywords list all entries priority */
    static getList<Data = Record<string, unknown>, Result = unknown>(includeInactive?: boolean): RegistryItem<Data, Result>[];
    /** Adds an entry, replacing any existing entry with the same id. @keywords add set insert entry */
    static add<Data = Record<string, unknown>, Result = unknown>(item: RegistryItem<Data, Result>): void;
    /** Registers a change callback; duplicate references to the same callback are ignored. @keywords callback listener change subscribe */
    static addCallback(callback: RegistryChangeCallback): void;
    /** Adds multiple homogeneous entries, replacing entries with matching ids. @keywords add list batch entries */
    static addList<Data = Record<string, unknown>, Result = unknown>(items: ReadonlyArray<RegistryItem<Data, Result>>): void;
    /** Adds multiple heterogeneous entries, replacing entries with matching ids. @keywords add list batch mixed entries */
    static addList(items: ReadonlyArray<RegistryItem<unknown, unknown>>): void;
    /** Removes an entry by its unique id. @keywords remove delete entry */
    static remove(id: RegistryId): void;
    /** Removes all entries of the given group. @keywords remove delete group */
    static removeByGroup(group: RegistryGroup): void;
    /** Unregisters a previously registered change callback. @keywords callback unsubscribe listener change */
    static removeCallback(callback: RegistryChangeCallback): void;
    /** Removes all entries while keeping registered change callbacks. @keywords reset clear entries */
    static reset(): void;
    /** Executes the active entry matching the given id. @keywords execute run invoke entry */
    static execute<Result = unknown>(id: RegistryId): Result | undefined;
    /** Executes all active entries of a group in descending priority order. @keywords execute group run batch priority */
    static executeByGroup<Result = unknown>(group: RegistryGroup): Result[];
}