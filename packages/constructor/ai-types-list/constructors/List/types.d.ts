// md5:616c710426ffafb52dbdee430fa261a4 true
import type { ConstrClass, ListDataItem, ListList, ListNames, ConstrExpose } from '@dxtmisha/functional';
export type ListComponents = ListItemComponentInclude & ListGroupComponentInclude & ListMenuComponentInclude & InputComponentInclude;
export type ListEmits = EventClickEmits & {
    /** Event triggered when the list closes @keywords close, event, emit */
    close: [];
};
/** Exposed methods for controlling and inspecting list selection state @keywords list, expose, selection */
export interface ListExpose extends ConstrExpose<HTMLDivElement, object> {
    /** Checks if at least one list item is selected @keywords selected, check, state */
    isSelected(): boolean;
    /** Returns the list of currently selected item objects @keywords selected, list, items */
    getSelectedList(): ListList;
    /** Returns the names of currently selected items @keywords selected, names */
    getSelectedNames(): ListNames;
    /** Returns the values of currently selected items @keywords selected, values */
    getSelectedValues(): ListDataItem['value'][];
}
export type ListSlots = Record<string, (props: any) => any>;
export type ListClasses = {
    main: ConstrClass;
    space: string;
    line: string;
    subtitle: string;
    html: string;
    management: string;
    group: string;
    menu: string;
    filterInput: string;
    none: string;
};