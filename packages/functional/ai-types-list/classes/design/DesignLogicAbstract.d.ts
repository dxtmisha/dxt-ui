// md5:b1726486dade8e2706e4ff4f4037858b true
import { type Ref } from 'vue';
/** Abstract orchestrator for component logic dependencies; captures Vue effect scope and lazily creates/caches instances by key. @keywords logic, dependency, container, scope, cache */
export declare abstract class DesignLogicAbstract<E extends Element = Element, COMP extends ConstrComponent = ConstrComponent, EMITS extends ConstrItem = ConstrItem, SLOTS extends ConstrItem = ConstrItem, P extends ConstrItem = ConstrItem, CONSTRUCTORS extends ConstrConstructors<CONSTRUCTORS> = object> {
    /** Initializes orchestrator with component config, refs, dependencies, and optional lifecycle registration (default true). @keywords init, constructor, setup, lifecycle */
    constructor(props: Readonly<P>, element: Ref<E | undefined>, naming: DesignName, components?: DesignComponents<COMP, P> | undefined, slots?: SLOTS | undefined, emits?: ConstrEmit<EMITS> | undefined, constructors?: Partial<CONSTRUCTORS> | undefined, hasLifecycle?: boolean);
    /** Indicates whether the component mount hook has executed. @keywords mounted, lifecycle, state */
    readonly isMounted: Ref<boolean, boolean>;
    /** Checks if a dependency instance for the given key is already cached. @keywords has, cached, check, instance */
    hasInstance<K extends keyof CONSTRUCTORS & string>(name: K): boolean;
    /** Returns cached dependency or creates it in the captured EffectScope (binding scope to DesignLifecycleAbstract; skips caching on error). @keywords get, create, lazy, cache, scope */
    getInstance<K extends keyof CONSTRUCTORS & string>(name: K): ConstrInstance<CONSTRUCTORS, K>;
    /** Invokes callback with dependency if cached or creatable via canCreate(), otherwise returns defaultValue or undefined. @keywords call, invoke, guard, fallback */
    callInstance<K extends keyof CONSTRUCTORS & string, R = void, D = undefined>(name: K, callback: (instance: ConstrInstance<CONSTRUCTORS, K>) => R, defaultValue?: D | (() => D)): R | D;
    /** Invokes callback with dependency if allowed, returning its array result or an empty array. @keywords call, array, guard, fallback */
    callInstanceArray<K extends keyof CONSTRUCTORS & string, T = unknown>(name: K, callback: (instance: ConstrInstance<CONSTRUCTORS, K>) => T[]): T[];
    /** Invokes callback with dependency if allowed, returning its boolean result or false. @keywords call, boolean, guard, fallback */
    callInstanceBoolean<K extends keyof CONSTRUCTORS & string>(name: K, callback: (instance: ConstrInstance<CONSTRUCTORS, K>) => boolean): boolean;
    /** Shorthand alias for getInstance(). @keywords alias, get, instance */
    i<K extends keyof CONSTRUCTORS & string>(name: K): ConstrInstance<CONSTRUCTORS, K>;
}