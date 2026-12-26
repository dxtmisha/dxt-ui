// md5:90381541b3d841898b7e8cfebde9dc00 true
/** Static reactive facade over global Registry; shared version ref updates all computed projections on mutations without per-request SSR listener leaks. @remarks Methods is, has, hasGroup, get, getByGroup, and getList allocate a new computed() per call; inside computed()/watch(), read getVersion().value and call Registry.* directly. @keywords registry reactive facade computed version SSR */
export declare class RegistryRef {
/** Returns computed active state for registry entry by id. @keywords registry active state computed */
static is(id: RefOrNormal<RegistryId>): ComputedRef<boolean>;
/** Returns computed existence flag for registry entry; includes inactive entries unless includeInactive is false. @keywords registry exists computed */
static has(id: RefOrNormal<RegistryId>, includeInactive?: RefOrNormal<boolean>): ComputedRef<boolean>;
/** Returns computed flag whether any entry exists in group. @keywords registry group exists computed */
static hasGroup(group: RefOrNormal<RegistryGroup>, includeInactive?: RefOrNormal<boolean>): ComputedRef<boolean>;
/** Returns computed registry entry for id. @keywords registry entry get computed */
static get<Data = Record<string, unknown>, Result = unknown>(id: RefOrNormal<RegistryId>, includeInactive?: RefOrNormal<boolean>): ComputedRef<RegistryItem<Data, Result> | undefined>;
/** Returns computed entries for group sorted by descending priority. @keywords registry group list entries priority computed */
static getByGroup<Data = Record<string, unknown>, Result = unknown>(group: RefOrNormal<RegistryGroup>, includeInactive?: RefOrNormal<boolean>): ComputedRef<RegistryItem<Data, Result>[]>;
/** Returns computed shallow copy of registry entries sorted by descending priority. @keywords registry list entries priority computed */
static getList<Data = Record<string, unknown>, Result = unknown>(includeInactive?: RefOrNormal<boolean>): ComputedRef<RegistryItem<Data, Result>[]>;
/** Returns shared read-only mutation version ref; useful inside computed()/watch() to avoid nested computed refs. @keywords registry version mutation reactive */
static getVersion(): Readonly<ShallowRef<number>>;
/** Adds or replaces registry entry. @keywords registry add replace entry */
static add<Data = Record<string, unknown>, Result = unknown>(item: RegistryItem<Data, Result>): void;
/** Registers change callback for registry mutations. @keywords registry callback listener change */
static addCallback(callback: RegistryChangeCallback): void;
/** Adds or replaces multiple homogeneous registry entries. @keywords registry add list entries */
static addList<Data = Record<string, unknown>, Result = unknown>(items: ReadonlyArray<RegistryItem<Data, Result>>): void;
/** Adds or replaces multiple heterogeneous registry entries. @keywords registry add list entries heterogeneous */
static addList(items: ReadonlyArray<RegistryItem<unknown, unknown>>): void;
/** Removes registry entry by id. @keywords registry remove delete entry */
static remove(id: RegistryId): void;
/** Removes all registry entries in group. @keywords registry remove group entries */
static removeByGroup(group: RegistryGroup): void;
/** Unregisters previously registered change callback. @keywords registry callback listener remove */
static removeCallback(callback: RegistryChangeCallback): void;
/** Clears all registry entries while preserving registered callbacks. @keywords registry reset clear entries */
static reset(): void;
/** Executes active registry entry by id. @keywords registry execute entry */
static execute<Result = unknown>(id: RegistryId): Result | undefined;
/** Executes active registry entries in group by descending priority. @keywords registry execute group entries priority */
static executeByGroup<Result = unknown>(group: RegistryGroup): Result[];
}