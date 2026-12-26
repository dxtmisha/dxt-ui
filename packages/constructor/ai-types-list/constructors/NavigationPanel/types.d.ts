// md5:041d2299604f2ced800c1cea32ac62d5 true
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
/** Component dependencies required by NavigationPanel. @keywords NavigationPanel components include */
export type NavigationPanelComponents = NavigationListComponentInclude & NavigationRailComponentInclude & MotionAxisComponentInclude & MotionFadeComponentInclude;
/** Events emitted by NavigationPanel. @keywords NavigationPanel emits events */
export type NavigationPanelEmits = EventClickEmits & ModelEmitsCompact & ModelEmitsMenu;
/** Public API exposed by NavigationPanel. @keywords NavigationPanel expose API */
export interface NavigationPanelExpose extends ConstrExpose<HTMLDivElement, object> {
    /** Opens the additional menu. @keywords open menu */
    openMenu(menu: string): void;
    /** Closes the additional menu. @keywords close menu */
    closeMenu(): void;
    /** Toggles between full and compact views. @keywords toggle compact */
    toggle(): void;
    /** Sets compact or full view. @keywords set compact */
    setCompact(compact: boolean): void;
}
/** Slot definitions for NavigationPanel. @keywords NavigationPanel slots */
export interface NavigationPanelSlots {
    /** Content above menu lists. @keywords header slot */
    header?(props: NavigationPanelSlotProps): any;
    /** Content below menu lists. @keywords footer slot */
    footer?(props: NavigationPanelSlotProps): any;
    /** Additional menus keyed by menu property value. @keywords menu slot dynamic */
    [menu: string]: ((props: NavigationPanelSlotProps) => any) | undefined;
}
/** CSS class names for NavigationPanel subelements. @keywords NavigationPanel classes CSS */
export type NavigationPanelClasses = {
    main: ConstrClass;
    motionFade: string;
    motionAxis: string;
    navigationList: string;
    navigationRail: string;
    view: string;
    body: string;
    views: string;
    list: string;
    header: string;
    footer: string;
    content: string;
    top: string;
    bottom: string;
    menu: string;
    menuBody: string;
};