// md5:03031bb32995b036f60614c92b0d9391 true
import type { Ref } from 'vue';
import type { ConstrBind } from '@dxtmisha/functional';
/** Window lifecycle states. @keywords window status lifecycle display preparation flash open hide close */
export declare enum WindowStatusItem {
    /** Display state. */
    display = "display",
    /** Preparation state. */
    preparation = "preparation",
    /** Flash state. */
    flash = "flash",
    /** Open state. */
    open = "open",
    /** Hide state. */
    hide = "hide",
    /** Close state. */
    close = "close"
}
/** Window behavior and appearance control flags. @keywords window control block blockChildren blockOther close static controlStatic controlOpenOnly controlActive persistent */
export declare enum WindowStatusControlItem {
    /** Blocks parent closing from child control. */
    block = "block",
    /** Blocks backdrop closing when an element exists inside the window body. */
    blockChildren = "blockChildren",
    /** Blocks closing other underlying open windows. */
    blockOther = "blockOther",
    /** Closes current window on click. */
    close = "close",
    /** Prevents autoClose and click actions on inner elements. */
    static = "static",
    /** Prevents control from opening the window. */
    controlStatic = "controlStatic",
    /** Control only opens the window and does not close it when already open. */
    controlOpenOnly = "controlOpenOnly",
    /** Active control state class. */
    controlActive = "controlActive",
    /** Persistent wobble/flash animation modifier. */
    persistent = "persistent"
}
/** Window event payload. @keywords window event emit options id element control open */
export type WindowEmitOptions = {
    /** Unique window identifier. */
    id: string;
    /** Window DOM element. */
    element?: HTMLDivElement;
    /** Control DOM element. */
    control?: HTMLElement;
    /** Window open state. */
    open: boolean;
};
/** CSS class map for window styling and control states. @keywords window classes css block blockChildren blockOther close static control controlId controlStatic controlOpenOnly controlActive persistent */
export type WindowClassesList = {
    /** Prevents parent close from child control. */
    block: string;
    /** Blocks backdrop close of current window from inside body. */
    blockChildren: string;
    /** Blocks closing other underlying open windows. */
    blockOther: string;
    /** Explicit close trigger inside window body. */
    close: string;
    /** Prevents autoClose dismissal on inner click. */
    static: string;
    /** Control element class. */
    control: string;
    /** Control element class with unique window ID. */
    controlId: string;
    /** Disables window opening from control. */
    controlStatic: string;
    /** Restricts control to open-only behavior. */
    controlOpenOnly: string;
    /** Active control class when window is open. */
    controlActive: string;
    /** Persistent animation modifier class. */
    persistent: string;
};
/** Window click event type. @keywords window click event keyboard mouse touch */
export type WindowEventClickType = KeyboardEvent | MouseEvent | TouchEvent;
/** Window click event handler. @keywords window click handler event */
export type WindowEventClick = (event: WindowEventClickType) => Promise<void>;
/** Base window class inclusion contract. @keywords window control classes */
export type WindowControlBasic = {
    /** Window CSS classes list. */
    classesWindow: WindowClassesList;
};
/** Window control item data for bindings and handlers. @keywords window control item class open click keydown contextmenu binds */
export type WindowControlItem = WindowControlBasic & {
    /** CSS class string. */
    class: string;
    /** Reactive open state. */
    open: Ref<boolean>;
    /** Click event handler. */
    onClick: WindowEventClick;
    /** Keydown event handler. */
    onKeydown: WindowEventClick;
    /** Context menu event handler. */
    onContextmenu: WindowEventClick;
    /** Binding properties. */
    binds: AriaList & {
        /** Binding class. */
        class: string;
        /** Click event handler for binding. */
        onClick: WindowEventClick;
        /** Keydown event handler for binding. */
        onKeydown: WindowEventClick;
        /** Context menu event handler for binding. */
        onContextmenu: WindowEventClick;
    };
};
/** Component map for including the Window component. @keywords window component include */
export type WindowComponentInclude = {
    /** Window component configuration. */
    window?: object;
};
/** Event map for Window inclusion. @keywords window emits include event */
export type WindowEmitsInclude = {
    /** Window event triggered on state change. */
    window: [options: WindowEmitOptions];
};
/** Window expose inclusion contract. @keywords window expose getWindowElement */
export interface WindowExposeInclude extends WindowExpose {
    /** Returns reference to the window element. */
    getWindowElement(): ConstrBind<WindowExpose> | undefined;
}
/** Props for including and configuring the Window component. @keywords window props include disabled autoClose disableFocusReturn windowAttrs */
export type WindowPropsInclude<Window extends WindowPropsBasic = WindowPropsBasic> = {
    /** Disabled state. */
    disabled?: boolean;
    /** Enables auto close on outside click. */
    autoClose?: boolean;
    /** Disables returning focus to control on close. */
    disableFocusReturn?: boolean;
    /** Additional attributes for Window component. */
    windowAttrs?: ConstrBind<Window>;
};
/** CSS variable name for MotionTransform body type. @keywords window type body css variable */
export declare const __WINDOW_TYPE_BODY_NAME = "--sys-type-body";