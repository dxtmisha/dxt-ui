// md5:1f91d953752bca777be8c8ceffb008b1 true
import type { ListSelectedList } from '@dxtmisha/functional';
type TabsPropsToken = {};
/** Base properties for the Tabs component. @keywords tabs, props, navigation, axis */
export type TabsPropsBasic<TabItem extends TabItemPropsBasic = TabItemPropsBasic, TabsNavigation extends TabsNavigationPropsBasic = TabsNavigationPropsBasic, MotionAxis extends MotionAxisPropsBasic = MotionAxisPropsBasic> = TabsNavigationPropsInclude<TabItem, TabsNavigation> & MotionAxisPropsInclude<MotionAxis> & ModelPropsSelected<ListSelectedList>;
export type TabsProps = TabsPropsBasic & TabsPropsToken;
/** Default properties for the Tabs component. @keywords tabs, defaults */
export declare const defaultsTabs: {
    modelSelected: undefined;
    selected: undefined;
};