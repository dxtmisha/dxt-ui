// md5:4dd0e78df0f1bdb057ad170b325eed76 true
import type { ListSelectedList } from '@dxtmisha/functional';
type NavigationPanelPropsToken = {
    compact?: boolean;
    adaptive?: 'compactAlways';
};
/** Basic properties of the NavigationPanel component. @keywords NavigationPanel props basic menu list selected compact */
export type NavigationPanelPropsBasic<NavigationItem extends NavigationItemPropsBasic = NavigationItemPropsBasic, NavigationList extends NavigationListPropsBasic = NavigationListPropsBasic, NavigationRail extends NavigationRailPropsBasic = NavigationRailPropsBasic, MotionAxis extends MotionAxisPropsBasic = MotionAxisPropsBasic, MotionFade extends MotionFadePropsBasic = MotionFadePropsBasic> = NavigationListPropsInclude<NavigationList> & NavigationRailPropsInclude<NavigationRail> & Pick<MotionAxisPropsInclude<MotionAxis>, 'motionAxisAttrs'> & MotionFadePropsInclude<MotionFade> & TextNavigationPropsInclude & ModelPropsCompact & ModelPropsMenu & {
    /** Name of the open additional menu; its content comes from the slot with the same name. @keywords menu slot name */
    menu?: string;
    /** List of selected items. @keywords selected */
    selected?: ListSelectedList;
    /** Whether the menu lists are disabled. @keywords disabled */
    disabled?: boolean;
    /** Top menu list of the panel. @keywords listTop menu */
    listTop?: NavigationPanelListRecord<NavigationItem>;
    /** Bottom menu list of the panel. @keywords listBottom menu */
    listBottom?: NavigationPanelListRecord<NavigationItem>;
    /** Own top menu list for the compact view; otherwise listTop is used. @keywords listTopCompact compact */
    listTopCompact?: NavigationPanelListRecord<NavigationItem>;
    /** Own bottom menu list for the compact view; otherwise listBottom is used. @keywords listBottomCompact compact */
    listBottomCompact?: NavigationPanelListRecord<NavigationItem>;
    /** Key for the label in the data object. @keywords keyLabel */
    keyLabel?: string;
    /** Key for the value in the data object. @keywords keyValue */
    keyValue?: string;
    /** HTML tag of the panel. @keywords tag html */
    tag?: 'nav' | 'div' | 'aside' | string;
};
export type NavigationPanelProps = NavigationPanelPropsBasic & NavigationPanelPropsToken;
/** Default values for NavigationPanel properties. @keywords defaults NavigationPanel */
export declare const defaultsNavigationPanel: {
    menu: undefined;
    selected: undefined;
    keyLabel: string;
    keyValue: string;
    tag: string;
};
export {};