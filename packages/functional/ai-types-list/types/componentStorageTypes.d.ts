// md5:50d2e8f81d5940a99140e0c82009578e true
import type { Component } from 'vue';
import type { ItemList } from '@dxtmisha/functional-basic';

/** Vue component or lazy resolver function. @keywords component storage lazy resolver */
export type ComponentStorageComponent<C extends Component = Component> = C | (() => C | undefined);

/** Stored component and its default properties. @keywords component storage data props */
export type ComponentStorageData<C extends Component = Component, P extends ItemList = ItemList> = {
    component: ComponentStorageComponent<C>;
    props?: P;
};

/** Component item registered in storage. @keywords component storage item name */
export type ComponentStorageItem<C extends Component = Component, P extends ItemList = ItemList> = ComponentStorageData<C, P> & {
    name: string;
};

/** List of components for storage registration. @keywords component storage list */
export type ComponentStorageList = ComponentStorageItem[];

/** Component and merged properties resolved from storage. @keywords component storage return merged props */
export type ComponentStorageReturn<C extends Component = Component, P extends ItemList = ItemList> = {
    component: C;
    props: ConstrBind<P>;
};