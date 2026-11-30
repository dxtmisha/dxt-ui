// md5:410252b3201a6accee11a147f4ca2704 true
import type { ConstrBind, ListRecord, NumberOrString } from '@dxtmisha/functional';

export type TabsNavigationIdsList = Record<NumberOrString, string>;

export type TabsNavigationComponentInclude = {
    tabsNavigation?: object;
};

/** Properties for integrating TabsNavigation component. @keywords tabs, navigation, props */
export type TabsNavigationPropsInclude<TabItem extends TabItemPropsBasic = TabItemPropsBasic, TabsNavigation extends TabsNavigationPropsBasic = TabsNavigationPropsBasic> = {
    tabs?: ListRecord<TabItem> | ConstrBind<TabsNavigation>;
    tabItemAttrs?: ConstrBind<TabItem>;
    tabsNavigationAttrs?: ConstrBind<TabsNavigation>;
};