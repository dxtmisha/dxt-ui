// md5:804c876620cae7dfd5494c63d0914e86 true
import type { ConstrBind, ListRecord, ListSelectedList } from '@dxtmisha/functional';

type TabsNavigationPropsToken = {
    divider?: boolean;
};

/** Base properties for the TabsNavigation component. @keywords tabs, navigation, props */
export type TabsNavigationPropsBasic<TabItem extends TabItemPropsBasic = TabItemPropsBasic, HorizontalScroll extends HorizontalScrollPropsBasic = HorizontalScrollPropsBasic> = HorizontalScrollPropsInclude<HorizontalScroll> & ModelPropsSelected<ListSelectedList> & {
    /** Selected tab values. */
    selected?: ListSelectedList;
    /** Tab items list. */
    list?: ListRecord<TabItem>;
    /** HTML tag for tabs navigation. */
    tag?: TabItem['tag'];
    /** Key for tab item label. */
    keyLabel?: string;
    /** Key for tab item value. */
    keyValue?: string;
    /** Additional attributes for tab items. */
    itemAttrs?: ConstrBind<TabItem>;
};

export type TabsNavigationProps = TabsNavigationPropsBasic & TabsNavigationPropsToken;

/** Default property values for TabsNavigation. @keywords tabs, navigation, defaults */
export declare const defaultsTabsNavigation: {
    modelSelected: undefined;
    selected: undefined;
    horizontalScrollBleed: boolean;
    horizontalScrollAlign: "left";
};