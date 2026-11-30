// md5:d56a8f438b84e5fc439babc36ae33238 true
import type { Ref } from 'vue';
import type { ConstrBind, NumberOrStringOrBoolean } from '@dxtmisha/functional';
/** Basic menu control state and navigation methods @keywords menu, control, navigation */
export type MenuControlBasic = ListSlotsInclude & {
    /** Current loading state */
    loading: Ref<boolean>;
    /** Switch to the previous menu item @keywords menu, previous, prev */
    previous(): NumberOrStringOrBoolean | undefined;
    /** Switch to the next menu item @keywords menu, next */
    next(): NumberOrStringOrBoolean | undefined;
};
export type MenuControlItem = MenuControlBasic & WindowControlItem;
export type MenuComponentInclude = {
    menu?: object;
};
/** Menu expose functionality contract @keywords menu, expose, element */
export interface MenuExposeInclude extends MenuExpose {
    /** Get reference to the menu element @keywords menu, element, ref */
    getMenuElement(): Ref<ConstrBind<MenuExpose> | undefined>;
}
export type MenuSlotInclude = {
    /** Render window title slot @keywords slot, title */
    title?(props: MenuControlItem): any;
    /** Render window footer slot @keywords slot, footer */
    footer?(props: MenuControlItem): any;
    /** Render top context slot @keywords slot, context, top */
    contextTop?(props: MenuControlItem): any;
    /** Render bottom context slot @keywords slot, context, bottom */
    contextBottom?(props: MenuControlItem): any;
};
/** Menu integration properties @keywords menu, props, options */
export type MenuPropsInclude<Menu extends MenuPropsBasic = MenuPropsBasic> = {
    /** Whether the menu is disabled */
    disabled?: boolean;
    /** Disable returning focus to the control element on close */
    disableFocusReturn?: boolean;
    /** Additional attributes for the Menu component */
    menuAttrs?: ConstrBind<Menu>;
};