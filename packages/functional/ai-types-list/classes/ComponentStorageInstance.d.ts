// md5:db105a6c8e75e2d26e26ce7dcff90eb9 true
import { type Component, type VNode } from 'vue';
import { type ItemList } from '@dxtmisha/functional-basic';
/**
 * Stores Vue components with default props and resolves them by name, merging defaults with passed props via `toBind`.
 * @keywords component storage instance registry default props resolve
 */
export declare class ComponentStorageInstance {
    /** Initializes the storage with an optional list of components. @keywords constructor init list */
    constructor(list?: ComponentStorageList);
    /** Checks whether a component is registered under the given name. @keywords has exists contains */
    has(name: string): boolean;
    /** Resolves a component by name and merges its default props with passed props. @keywords get resolve merge props */
    get<C extends Component = Component, P extends ItemList = ItemList>(name: string, props?: P): ComponentStorageReturn<C, P> | undefined;
    /** Returns only the resolved Vue component registered under the given name. @keywords getComponent resolve fetch */
    getComponent<C extends Component = Component>(name: string): C | undefined;
    /** Registers a Vue component or lazy resolver with optional default props. @keywords add register component lazy */
    add<C extends Component = Component, P extends ItemList = ItemList>(name: string, component: ComponentStorageComponent<C>, props?: P): this;
    /** Registers a list of components with their default props. @keywords addList register batch */
    addList(list: ComponentStorageList): this;
    /** Returns a render function rendering the registered component with merged props, children, and auto key. @keywords render component vnode children key */
    render<C extends Component = Component, P extends ItemList = ItemList>(name: string, props?: P, children?: RawChildren | RawSlots, index?: string): () => VNode | undefined;
}