// md5:b4f1f531958964ac28825df3670bdc17 true
import type { Ref } from 'vue';
import type { ConstrBind, NumberOrStringOrBoolean } from '@dxtmisha/functional';
/** Basic menu control with loading state and item navigation @keywords menu, control, navigation */
export type MenuControlBasic = ListSlotsInclude & {
    /** Current loading state */
    loading: Ref<boolean>;
    /** Switches to the previous item @keywords menu, previous, navigation */
    previous(): NumberOrStringOrBoolean | undefined;
    /** Switches to the next item @keywords menu, next, navigation */
    next(): NumberOrStringOrBoolean | undefined;
};
export type MenuControlItem = MenuControlBasic & WindowControlItem;
export type MenuComponentInclude = {
    menu?: object;
};
/** Methods exposed by all menu variants @keywords menu, expose, items */
export declare const MENU_EXPOSE_ITEMS: readonly ComponentIncludeExposeItem[];
/** Menu expose interface with menu element reference @keywords menu, expose, ref */
export interface MenuExposeInclude extends MenuExpose {
    /** Reference to the menu element @keywords menu, element, ref */
    getMenuElement(): Ref<ConstrBind<MenuExpose> | undefined>;
}
export type MenuSlotInclude = {
    /** Title slot for window header @keywords menu, slot, title */
    title?(props: MenuControlItem): any;
    /** Footer slot for window bottom @keywords menu, slot, footer */
    footer?(props: MenuControlItem): any;
    /** Context slot for top area @keywords menu, slot, context */
    contextTop?(props: MenuControlItem): any;
    /** Context slot for bottom area @keywords menu, slot, context */
    contextBottom?(props: MenuControlItem): any;
};
/** Props for including a menu component @keywords menu, props, include */
export type MenuPropsInclude<Menu extends MenuPropsBasic = MenuPropsBasic> = {
    /** Whether the menu is disabled */
    disabled?: boolean;
    /** Disables returning focus to the control element on close */
    disableFocusReturn?: boolean;
    /** Additional attributes for the menu component */
    menuAttrs?: ConstrBind<Menu>;
};