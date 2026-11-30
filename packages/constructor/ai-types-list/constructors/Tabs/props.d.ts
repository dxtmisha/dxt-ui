// md5:713765af68458909b194a5a627d27939 true
import type { ListSelectedList } from '@dxtmisha/functional';
type TabsPropsToken = {};
/** Base properties for the Tabs component. @keywords tabs, navigation, motion, properties */
export type TabsPropsBasic<TabItem extends TabItemPropsBasic = TabItemPropsBasic, TabsNavigation extends TabsNavigationPropsBasic = TabsNavigationPropsBasic, MotionAxis extends MotionAxisPropsBasic = MotionAxisPropsBasic> = TabsNavigationPropsInclude<TabItem, TabsNavigation> & MotionAxisPropsInclude<MotionAxis> & ModelPropsSelected<ListSelectedList>;
export type TabsProps = TabsPropsBasic & TabsPropsToken;
/** Default values for Tabs component properties. @keywords tabs, defaults */
export declare const defaultsTabs: {};