// md5:322563213527c56b8e0a5b864b92d3c9 true
import type { ComputedRef } from 'vue';
import type { ListDataItem, ListList, ListNames } from '@dxtmisha/functional';

/** Components required for List operation @keywords list, component, include */
export type ListComponentInclude = {
    /** List component configuration */
    list?: object;
};

/** Slot properties exposed by List-based containers @keywords list, slots, selection */
export type ListSlotsInclude = {
    /** Whether at least one item is selected */
    isSelected: ComputedRef<boolean>;
    /** Selected elements list */
    selectedList: ComputedRef<ListList>;
    /** Names of selected elements */
    selectedNames: ComputedRef<ListNames>;
    /** Values of selected elements */
    selectedValues: ComputedRef<ListDataItem['value'][]>;
};