// md5:31696834a2c92d4b2c1175447f36fd83 true
import type { ConstrBind, ListRecord, ListSelectedItem, ListSelectedList } from '@dxtmisha/functional';
export type ListPropsToken = {
  axis?: 'x' | 'y';
  divider?: boolean;
};
/** Base configuration properties for the list component. @keywords list, properties, configuration */
export type ListPropsBasic<Icon extends IconPropsBasic = IconPropsBasic, ListItem extends ListItemPropsBasic = ListItemPropsBasic, Input extends InputPropsBasic = InputPropsBasic> = AriaRolePropsInclude & AriaMultiselectablePropsInclude & TextNotFoundPropsInclude & ListItemLazyPropsInclude & {
  /** Currently focused item. */
  focus?: ListSelectedItem;
  /** List of selected items. */
  selected?: ListSelectedList;
  /** Whether the list is disabled. */
  disabled?: boolean;
  /** Whether to use simplified rendering mode. */
  lite?: boolean;
  /** Data list records. */
  list?: ListRecord<ListItem>;
  /** Item count threshold to activate lite mode. */
  liteThreshold?: number;
  /** Search string for highlighting matches. */
  highlight?: string;
  /** Starting character length for search highlighting. */
  highlightLengthStart?: number;
  /** Whether to display the search input. */
  showSearch?: boolean;
  /** Whether filtering mode is enabled. */
  filterMode?: boolean;
  /** Key for the label in the data object. */
  keyLabel?: string;
  /** Key for the value in the data object. */
  keyValue?: string;
  /** Maximum number of items. */
  max?: string | number;
  /** HTML tag for the list root element. */
  tag?: 'div' | 'button' | 'a' | 'span' | string;
  /** Layout axis orientation. */
  axis?: 'x' | 'y';
  /** Whether to show dividers between items. */
  divider?: boolean;
  /** Visual style for item selection. */
  selectionStyle?: ListItem['selectionStyle'];
  /** Additional attributes for list items. */
  itemAttrs?: ConstrBind<ListItem>;
  /** Attributes for the item management component. */
  itemManagementAttrs?: ConstrBind<ListItem>;
  /** Attributes for the item group component. */
  itemGroupAttrs?: ConstrBind<ListItem>;
  /** Attributes for the item menu component. */
  itemMenuAttrs?: ConstrBind<ListItem>;
  /** Additional attributes for the search input. */
  inputSearchAttrs?: ConstrBind<Input>;
  /** Downward arrow icon. */
  iconArrowDown?: IconValue<Icon>;
  /** Rightward arrow icon. */
  iconArrowRight?: IconValue<Icon>;
  /** Search icon. */
  iconSearch?: IconValue<Icon>;
  /** ARIA role for items. */
  roleItem?: RoleType;
  /** Tab index for keyboard navigation. */
  tabindex?: string | number;
  /** Whether external control is enabled. */
  control?: boolean;
};
/** List component properties combining basic and design token configurations. @keywords list, props */
export type ListProps = ListPropsBasic & ListPropsToken;
/** Default property values for the list component. @keywords list, defaults */
export declare const defaultsList: {
  axis: string;
  focus: undefined;
  selected: undefined;
  keyLabel: string;
  keyValue: string;
  tag: string;
  role: string;
  tabindex: number;
  lazyCacheHeight: boolean;
};