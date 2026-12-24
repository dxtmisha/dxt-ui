// md5:c821b56a49d1f7972722d5c4fc1809f9 true
import type { ElementOrString, NormalOrPromise } from '@dxtmisha/functional';
/** Window configuration tokens. @keywords window props tokens */
type WindowPropsToken = {
    width?: string | 'auto' | 'max' | 'custom';
    height?: string | 'auto' | 'max' | 'custom';
    hide?: boolean;
    axis?: 'x' | 'y' | 'on';
    imagePosition?: 'top' | 'left';
    dense?: boolean;
    alignment?: 'center' | 'top' | 'topRight' | 'topLeft' | 'topFull' | 'right' | 'rightFull' | 'bottom' | 'bottomRight' | 'bottomLeft' | 'bottomFull' | 'left' | 'leftFull';
    origin?: 'center' | 'top' | 'right' | 'bottom' | 'left' | 'topToBottom' | 'rightToLeft' | 'bottomToTop' | 'leftToRight';
    adaptive?: 'menu' | 'menuWindow' | 'modal' | 'modalDynamic' | 'actionSheetRight' | 'actionSheetBottom' | 'static';
    fullscreen?: boolean;
    overscroll?: boolean;
    closeButton?: boolean;
    closeMobileHide?: boolean;
    widthMatch?: boolean;
};
/** Base window props with hooks, state, style, and technical options. @keywords window props basic */
export type WindowPropsBasic<Scrollbar extends ScrollbarPropsBasic = ScrollbarPropsBasic, Icon extends IconPropsBasic = IconPropsBasic, Image extends ImagePropsBasic = ImagePropsBasic> = ScrollbarPropsInclude<Scrollbar> & ImagePropsInclude<Image> & AriaRoleByPropsInclude & AriaHaspopupPropsInclude & AriaLabelPropsInclude & TextClosePropsInclude & ModelPropsOpen & {
    /** Whether the window is open. @keywords window open state */
    open?: boolean;
    /** Whether the window is disabled. @keywords window disabled state */
    disabled?: boolean;
    /** Hook called during window preparation. @keywords window preparation hook */
    preparation?(): NormalOrPromise<void>;
    /** Hook called before the window starts opening. @keywords window before open hook */
    beforeOpening?(): NormalOrPromise<boolean>;
    /** Hook called while the window is opening. @keywords window opening hook */
    opening?(): NormalOrPromise<boolean>;
    /** Hook called before the window starts closing. @keywords window before close hook */
    beforeClosing?(): NormalOrPromise<boolean>;
    /** Hook called while the window is closing. @keywords window closing hook */
    closing?(): NormalOrPromise<boolean>;
    /** Whether to enable the context menu; Shift+F10 opens it from the keyboard. @keywords window context menu keyboard */
    contextmenu?: boolean;
    /** Whether to enable static mode. @keywords window static mode */
    staticMode?: boolean;
    /** Element over which the window is displayed. @keywords window over element anchor */
    overElement?: ElementOrString<HTMLElement>;
    /** Whether to automatically close the window. @keywords window auto close */
    autoClose?: boolean;
    /** Whether the window is persistent and cannot be closed by clicking outside. @keywords window persistent outside click */
    persistent?: boolean;
    /** Whether to use a flash effect. @keywords window flash effect */
    flash?: boolean;
    /** Whether the window should be in the DOM. @keywords window dom */
    inDom?: boolean;
    /** Indent from the control element. @keywords window indent offset */
    indent?: number;
    /** Whether to show a divider. @keywords window divider */
    divider?: boolean;
    /** Whether to show a close button. @keywords window close button */
    closeButton?: boolean;
    /** Icon for the close button. @keywords window close icon */
    iconClose?: IconValue<Icon>;
    /** Whether the window is inert. @keywords window inert */
    inert?: boolean;
    /** Whether to automatically manage tab index. @keywords window tab index */
    autoTabIndex?: boolean;
    /** Whether to disable returning focus to the previous element on close. @keywords window focus return */
    disableFocusReturn?: boolean;
    /** Whether to close the window on Esc key press. @keywords window esc close */
    closeOnEsc?: boolean;
    /** Whether to open the window on Arrow Down key press. @keywords window arrow down open */
    openOnArrowDown?: boolean;
    /** Showcase (embedded) display mode: renders inside the current parent and cannot be closed by user actions (clicks, scrim, `.close`, or `Escape`). @keywords window embedded showcase display mode */
    embedded?: boolean;
};
/** Incoming window properties. @keywords window props */
export type WindowProps = WindowPropsBasic & WindowPropsToken;
/** Default values for window properties. @keywords window defaults */
export declare const defaultsWindow: {
    axis: string;
    imagePosition: string;
    overscroll: boolean;
    indent: number;
    ariaHaspopup: string;
    role: string;
    inert: boolean;
    autoTabIndex: boolean;
    closeOnEsc: boolean;
};