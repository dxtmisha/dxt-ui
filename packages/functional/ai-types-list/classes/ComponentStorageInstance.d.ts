// md5:11ae4209ddd4f18a9cb543184d3f8cc2 true
import type { Component, VNode } from 'vue';
import { type ItemList } from '@dxtmisha/functional-basic';
/** Stores and resolves Vue components with default props merged via toBind. @keywords component storage, registry, vue, default props, toBind */
export declare class ComponentStorageInstance {
    /** Initializes the component storage with an optional list of components. @keywords init, constructor, component list */
    constructor(list?: ComponentStorageList);
    /** Retrieves a component by name and merges its default props with the provided props. @keywords get, resolve, component, merge props */
    get<C extends Component = Component, P extends ItemList = ItemList>(name: string, props?: P): ComponentStorageReturn<C, P> | undefined;
    /** Checks whether a component with the given name is registered. @keywords has, exists, check component */
    has(name: string): boolean;
    /** Registers a Vue component with optional default props. @keywords add, register, component, default props */
    add<C extends Component = Component, P extends ItemList = ItemList>(name: string, component: C, props?: P): this;
    /** Registers multiple Vue components and their default props from a list. @keywords addList, batch register, components */
    addList(list: ComponentStorageList): this;
    /** Returns a render function for a registered component with merged props, children, and optional key index. @keywords render, VNode, slots, children, vue */
    render<C extends Component = Component, P extends ItemList = ItemList>(name: string, props?: P, children?: RawChildren | RawSlots, index?: string): () => VNode | undefined;
}