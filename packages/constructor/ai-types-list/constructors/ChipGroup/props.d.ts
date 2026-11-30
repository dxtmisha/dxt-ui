// md5:b964ab8f7d3caa1014b463c3fac2cb42 true
import type { ConstrBind, ListSelectedList } from '@dxtmisha/functional';

export type ChipGroupPropsToken = {};

/** Basic configuration properties for the ChipGroup component. @keywords chip group, basic props, selection */
export type ChipGroupPropsBasic<Chip extends ChipPropsBasic = ChipPropsBasic> = ModelPropsSelected<ListSelectedList> & {
    readonly?: boolean;
    selected?: ListSelectedList;
    list?: ChipGroupData;
    iconWhenSelected?: boolean;
    multiple?: boolean;
    keyLabel?: string;
    keyValue?: string;
    chipAttrs?: ConstrBind<Chip>;
};

/** Complete properties for the ChipGroup component. @keywords chip group, props */
export type ChipGroupProps = ChipGroupPropsBasic & ChipGroupPropsToken;

/** Default property values for the ChipGroup component. @keywords defaults, chip group */
export declare const defaultsChipGroup: {
    readonly: boolean;
};