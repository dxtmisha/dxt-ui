// md5:1c2f92d4fb765a66cf38a41d387c6250 true
import type { VNode } from 'vue';
import type { ConstrClass, ConstrItem, ListSelectedList } from '@dxtmisha/functional';

export type TabsNavigationComponents = HorizontalScrollComponentInclude & TabItemComponentInclude;
export type TabsNavigationEmits = EventClickEmits & ModelEmitsSelected<ListSelectedList>;
export interface TabsNavigationExpose {
    /** Returns map of item values to unique DOM identifiers. @keywords tabs, ids, dom */
    ids(): TabsNavigationIdsList;
}
export interface TabsNavigationSlots {
    /** Slot for content before tabs. @keywords leading, slot */
    leading?(props: ConstrItem): VNode[];
    /** Slot for content after tabs. @keywords trailing, slot */
    trailing?(props: ConstrItem): VNode[];
}
export type TabsNavigationClasses = {
    main: ConstrClass;
    item: string;
};