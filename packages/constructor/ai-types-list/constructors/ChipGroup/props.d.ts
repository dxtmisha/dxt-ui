// md5:260fb32b4d386f1e37e532fa7cab78b5 true
import type { ConstrBind, ListSelectedList } from '@dxtmisha/functional';

export type ChipGroupPropsToken = {};

/** Base properties for ChipGroup component @keywords chip, group, props */
export type ChipGroupPropsBasic<Chip extends ChipPropsBasic = ChipPropsBasic> = ModelPropsSelected<ListSelectedList> & {
  /** Whether the group is in read-only mode @keywords readonly */
  readonly?: boolean;
  /** List of selected values @keywords selected, selection */
  selected?: ListSelectedList;
  /** Data list for generating chips @keywords list, items, data */
  list?: ChipGroupData;
  /** Whether to show an icon when a chip is selected @keywords icon, selected */
  iconWhenSelected?: boolean;
  /** Whether multiple chips can be selected @keywords multiple, multiselect */
  multiple?: boolean;
  /** Key for the label in the data object @keywords key, label */
  keyLabel?: string;
  /** Key for the value in the data object @keywords key, value */
  keyValue?: string;
  /** Additional attributes for the Chip component @keywords attributes, chip */
  chipAttrs?: ConstrBind<Chip>;
};

/** Incoming properties for ChipGroup component @keywords props, chip, group */
export type ChipGroupProps = ChipGroupPropsBasic & ChipGroupPropsToken;

/** Default property values for ChipGroup @keywords defaults, chip */
export declare const defaultsChipGroup: {
  modelSelected: undefined;
  selected: undefined;
  readonly: boolean;
};