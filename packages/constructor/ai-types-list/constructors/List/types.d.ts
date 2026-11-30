// md5:e82cef3893a65922b7275f1e4ae86ae2 true
import type { ConstrClass, ListDataItem, ListList, ListNames } from '@dxtmisha/functional';
export type ListComponents = ListItemComponentInclude & ListGroupComponentInclude & ListMenuComponentInclude & InputComponentInclude;
export type ListEmits = EventClickEmits & {
  close: [];
};
export interface ListExpose {
  /** Checks if at least one item is selected. @keywords selected, check, state */
  isSelected(): boolean;
  /** Retrieves the list of selected elements. @keywords selected, list, items */
  getSelectedList(): ListList;
  /** Retrieves the names of selected elements. @keywords selected, names, labels */
  getSelectedNames(): ListNames;
  /** Retrieves the values of selected elements. @keywords selected, values, data */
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