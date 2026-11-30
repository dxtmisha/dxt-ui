// md5:31b3da7ae5b2b1e42b7f79945fda9a6e true
import type { ConstrBind, ListRecord, ListSelectedList } from '@dxtmisha/functional';

type TabsNavigationPropsToken = {
  divider?: boolean;
};

/** Base properties for the TabsNavigation component. @keywords tabs, navigation, props, basic */
export type TabsNavigationPropsBasic<TabItem extends TabItemPropsBasic = TabItemPropsBasic, HorizontalScroll extends HorizontalScrollPropsBasic = HorizontalScrollPropsBasic> = HorizontalScrollPropsInclude<HorizontalScroll> & ModelPropsSelected<ListSelectedList> & {
  /** List of selected values */
  selected?: ListSelectedList;
  /** List of tab items */
  list?: ListRecord<TabItem>;
  /** HTML tag for the tabs navigation */
  tag?: TabItem['tag'];
  /** Key for the label */
  keyLabel?: string;
  /** Key for the value */
  keyValue?: string;
  /** Additional attributes for each tab item */
  itemAttrs?: ConstrBind<TabItem>;
};

/** Type describing incoming properties for TabsNavigation. @keywords tabs, navigation, props */
export type TabsNavigationProps = TabsNavigationPropsBasic & TabsNavigationPropsToken;

/** Default values for TabsNavigation properties. @keywords tabs, navigation, defaults */
export declare const defaultsTabsNavigation: {
  horizontalScrollBleed: boolean;
  horizontalScrollAlign: "left";
};