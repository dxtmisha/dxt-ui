// md5:8f5a782a74cb6d688126c974f3804b83 true
import type { ConstrClass, SortColumnItem, ConstrExpose } from '@dxtmisha/functional';
export type TableHeaderItemComponents = ChipComponentInclude & IconComponentInclude & TooltipComponentInclude;
export type TableHeaderItemEmits = {
    /** Triggered when sort button is clicked @keywords sort, event, column */
    sort: [item: SortColumnItem];
};
export interface TableHeaderItemExpose extends ConstrExpose<HTMLDivElement, object> {
}
export interface TableHeaderItemSlots extends TableItemSlots {
    /** Custom tooltip body slot @keywords tooltip, slot */
    tooltip?(): any;
}
export type TableHeaderItemClasses = {
    /** Main element class name */
    main: ConstrClass;
    label: string;
    description: string;
    body: string;
    sort: string;
    tooltip: string;
};