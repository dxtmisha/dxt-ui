// md5:92e67124a4befd9f41dd4ce5440cecfc true
import type { VNode } from 'vue';
import type { ConstrClass, ConstrItem, ListSelectedList, ConstrExpose } from '@dxtmisha/functional';
export type TabsNavigationComponents = HorizontalScrollComponentInclude & TabItemComponentInclude;
export type TabsNavigationEmits = EventClickEmits & ModelEmitsSelected<ListSelectedList>;
export interface TabsNavigationExpose extends ConstrExpose<HTMLDivElement, object> {
    /** Returns map of item values to their unique DOM identifiers @keywords ids, map, dom, tabs */
    ids(): TabsNavigationIdsList;
}
export interface TabsNavigationSlots {
    /** Slot for content before the tabs @keywords leading, slot, tabs, before */
    leading?(props: ConstrItem): VNode[];
    /** Slot for content after the tabs @keywords trailing, slot, tabs, after */
    trailing?(props: ConstrItem): VNode[];
}
export type TabsNavigationClasses = {
    main: ConstrClass;
    item: string;
};