// md5:abbfe1e0c1d40be8ff7a73a72f9f2fa8 true
import type { Component, VNode } from 'vue';
import type { ItemList } from '@dxtmisha/functional-basic';
/** Static facade for storing and resolving Vue components with default properties using a shared runtime instance (including SSR). @keywords component storage registry facade vue */
export declare class ComponentStorage {
  /** Checks if a component with the specified name is registered. @keywords has exists registered */
  static has(name: string): boolean;
  /** Retrieves a registered component by name and merges its default properties with the passed properties. @keywords get component merge props */
  static get<C extends Component = Component, P extends ItemList = ItemList>(name: string, props?: P): ComponentStorageReturn<C, P> | undefined;
  /** Retrieves only the resolved Vue component registered under the given name. @keywords getComponent resolve vue component */
  static getComponent<C extends Component = Component>(name: string): C | undefined;
  /** Returns the shared ComponentStorageInstance instance. @keywords getItem instance shared storage */
  static getItem(): ComponentStorageInstance;
  /** Registers a Vue component or lazy resolver function with optional default properties. @keywords add register component lazy */
  static add<C extends Component = Component, P extends ItemList = ItemList>(name: string, component: ComponentStorageComponent<C>, props?: P): void;
  /** Registers a list of Vue components with their default properties. @keywords addList register list components */
  static addList(list: ComponentStorageList): void;
  /** Returns a render function that renders the registered component by name with merged properties and children. @keywords render function component children key */
  static render<C extends Component = Component, P extends ItemList = ItemList>(name: string, props?: P, children?: RawChildren | RawSlots, index?: string): () => VNode | undefined;
}