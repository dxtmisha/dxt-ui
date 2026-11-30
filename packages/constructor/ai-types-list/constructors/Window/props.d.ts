// md5:700f2409ec01a3ccd02673cff99bd2b5 true
import type { ElementOrString, NormalOrPromise } from '@dxtmisha/functional';

export type WindowPropsToken = {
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

export type WindowPropsBasic<Scrollbar extends ScrollbarPropsBasic = ScrollbarPropsBasic, Icon extends IconPropsBasic = IconPropsBasic, Image extends ImagePropsBasic = ImagePropsBasic> = ScrollbarPropsInclude<Scrollbar> & ImagePropsInclude<Image> & AriaRoleByPropsInclude & AriaHaspopupPropsInclude & TextClosePropsInclude & ModelPropsOpen & {
    /** Whether the window is open. */
    open?: boolean;
    /** Whether the window is disabled. */
    disabled?: boolean;
    /** Hook called during window preparation. @keywords preparation, setup, lifecycle */
    preparation?(): NormalOrPromise<void>;
    /** Hook called before the window starts opening. @keywords before-opening, lifecycle */
    beforeOpening?(): NormalOrPromise<boolean>;
    /** Hook called while the window is opening. @keywords opening, lifecycle */
    opening?(): NormalOrPromise<boolean>;
    /** Hook called before the window starts closing. @keywords before-closing, lifecycle */
    beforeClosing?(): NormalOrPromise<boolean>;
    /** Hook called while the window is closing. @keywords closing, lifecycle */
    closing?(): NormalOrPromise<boolean>;
    /** Whether to enable context menu mode. */
    contextmenu?: boolean;
    /** Whether to enable static positioning mode. */
    staticMode?: boolean;
    /** Target element over which the window is positioned. */
    overElement?: ElementOrString<HTMLElement>;
    /** Whether to automatically close the window on outside interaction. */
    autoClose?: boolean;
    /** Whether the window is persistent and cannot be closed by clicking outside. */
    persistent?: boolean;
    /** Whether to trigger a flash animation when persistent window is clicked outside. */
    flash?: boolean;
    /** Whether the window should remain in the DOM when closed. */
    inDom?: boolean;
    /** Indent offset in pixels from the anchor control element. */
    indent?: number;
    /** Whether to render a divider. */
    divider?: boolean;
    /** Whether to display a close button. */
    closeButton?: boolean;
    /** Icon configuration for the close button. */
    iconClose?: IconValue<Icon>;
    /** Whether the window is marked as inert. */
    inert?: boolean;
    /** Whether to automatically manage focus tab indices within the window. */
    autoTabIndex?: boolean;
    /** Whether to disable restoring focus to the previous element upon closing. */
    disableFocusReturn?: boolean;
    /** Whether to close the window when the Escape key is pressed. */
    closeOnEsc?: boolean;
    /** Whether to open the window when the Arrow Down key is pressed on the trigger. */
    openOnArrowDown?: boolean;
    /** Whether the window renders inline within its parent instead of a portal. */
    embedded?: boolean;
};

export type WindowProps = WindowPropsBasic & WindowPropsToken;

/** Default configuration values for the window component. @keywords window, defaults, options */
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