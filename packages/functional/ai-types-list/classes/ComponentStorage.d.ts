// md5:1d07b63e5a9019379c31ff29f7d0a9e1 true
import type { Component, VNode } from 'vue';
import type { ItemList } from '@dxtmisha/functional-basic';
/** Static facade for storing and resolving Vue components with default props via a shared runtime instance @keywords component, storage, registry, facade, ssr */
export declare class ComponentStorage {
    /** Retrieves a registered component by name with merged default and passed props @keywords get, resolve, component, props */
    static get<C extends Component = Component, P extends ItemList = ItemList>(name: string, props?: P): ComponentStorageReturn<C, P> | undefined;
    /** Checks if a component with the specified name is registered @keywords has, exists, check, component */
    static has(name: string): boolean;
    /** Returns the shared ComponentStorageInstance @keywords instance, storage, singleton */
    static getItem(): ComponentStorageInstance;
    /** Registers a Vue component with optional default props @keywords add, register, component, props */
    static add<C extends Component = Component, P extends ItemList = ItemList>(name: string, component: C, props?: P): void;
    /** Registers a list of Vue components with their default props @keywords add, list, batch, register, components */
    static addList(list: ComponentStorageList): void;
    /** Returns a render function for a registered component with merged props, children, and automatic key @keywords render, vnode, component, children, slots */
    static render<C extends Component = Component, P extends ItemList = ItemList>(name: string, props?: P, children?: RawChildren | RawSlots, index?: string): () => VNode | undefined;
}