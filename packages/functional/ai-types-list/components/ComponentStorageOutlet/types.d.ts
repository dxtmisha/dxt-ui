// md5:497e7e4d8648c73f1a46678ae3e18f9f true
import type { VNode } from 'vue';
export type ComponentStorageOutletEmits = {};
export interface ComponentStorageOutletSlots {
    default?(props: ConstrItem): VNode[];
    [key: string]: ((props: ConstrItem) => VNode[]) | undefined;
}
export interface ComponentStorageOutletProps {
    name?: string;
    props?: ConstrItem;
}
export interface ComponentStorageOutletExpose<ElementType = Element> {
    getElement<T = ElementType>(): T | undefined;
}
export declare const ComponentStorageOutletDefaults: {};