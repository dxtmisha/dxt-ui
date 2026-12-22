// md5:b251831172e41a298cce166f3eb96b3f true
import type { ConstrBind, ListSelectedList } from '@dxtmisha/functional';
type ChipGroupPropsToken = {};
/** Basic incoming properties for ChipGroup with configurable chip data, selection, and styling. @keywords ChipGroup props basic selection multiple readonly */
export type ChipGroupPropsBasic<Chip extends ChipPropsBasic = ChipPropsBasic> = ModelPropsSelected<ListSelectedList> & {
    /** Whether the group is read-only. @keywords readonly disabled */
    readonly?: boolean;
    /** List of selected values. @keywords selected values */
    selected?: ListSelectedList;
    /** Data list for generating chips. @keywords list data chips */
    list?: ChipGroupData;
    /** Whether to show an icon when a chip is selected. @keywords icon selected */
    iconWhenSelected?: boolean;
    /** Whether multiple chips can be selected. @keywords multiple selection */
    multiple?: boolean;
    /** Key for the label in the data object. @keywords key label */
    keyLabel?: string;
    /** Key for the value in the data object. @keywords key value */
    keyValue?: string;
    /** Additional attributes for the Chip component. @keywords chip attrs attributes */
    chipAttrs?: ConstrBind<Chip>;
};
/** Incoming properties for ChipGroup. @keywords ChipGroup props */
export type ChipGroupProps = ChipGroupPropsBasic & ChipGroupPropsToken;
/** Default values for ChipGroup properties. @keywords ChipGroup defaults */
export declare const defaultsChipGroup: {
    modelSelected: undefined;
    selected: undefined;
    readonly: boolean;
};