// md5:94ef659d777da31d8b81012d96b13b83 true
import { type VNode } from 'vue';
/** Typed registry of connected Vue components that resolves components by name, caches modifications, and creates VNodes. @keywords vue component registry, vnode factory, prop merge */
export declare class DesignComponents<COMP extends ConstrComponent = ConstrComponent, P extends ConstrItem = ConstrItem> {
    /** Initializes DesignComponents with component registry and optional modification map. @keywords constructor, init, registry */
    constructor(components?: COMP, modification?: ConstrComponentMod<P> | undefined);
    /** Returns the component registry entry without creating a VNode. @keywords component lookup, registry get */
    get<K extends keyof COMP>(name: K): COMP[K];
    /** Checks whether a component exists in the registry under the specified key. @keywords component exists, type guard */
    is<K extends keyof COMP>(name: K): name is K;
    /** Caches computed defaults for an index and merges them with explicit props. @keywords prop modification, merge props, defaults cache */
    getModification<K extends keyof P>(index?: K & string | string, props?: P[K] | ConstrItem): ConstrItem | undefined;
    /** Wraps the rendered VNode in an array, returning an empty array if missing. @keywords render component, vnode list, array */
    render<K extends keyof COMP, PK extends keyof P>(name: K & string, props?: P[PK] & ConstrItem | ConstrItem, children?: RawChildren | RawSlots, index?: PK & string | string): VNode[];
    /** Creates a single VNode with merged props and children, or undefined if missing. @keywords render single, vnode creator */
    renderOne<K extends keyof COMP, PK extends keyof P>(name: K & string, props?: P[PK] & ConstrItem | ConstrItem, children?: RawChildren | RawSlots, index?: PK & string | string): VNode | undefined;
    /** Appends rendered nodes to an existing array and returns the registry for chaining. @keywords render append, chainable vnode */
    renderAdd<K extends keyof COMP, PK extends keyof P>(item: unknown[], name: K & string, props?: P[PK] & ConstrItem | ConstrItem, children?: RawChildren | RawSlots, index?: PK & string | string): this;
}