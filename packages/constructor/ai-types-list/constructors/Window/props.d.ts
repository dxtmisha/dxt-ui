// md5:26349383d8fc2e8d742d4cb94155a3e1 true
import type { ElementOrString, NormalOrPromise } from '@dxtmisha/functional';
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
/** Window element properties with scrollbar, image, aria, and modal support. @keywords window props properties modal dialog popup */
export type WindowPropsBasic<Scrollbar extends ScrollbarPropsBasic = ScrollbarPropsBasic, Icon extends IconPropsBasic = IconPropsBasic, Image extends ImagePropsBasic = ImagePropsBasic> = ScrollbarPropsInclude<Scrollbar> & ImagePropsInclude<Image> & AriaRoleByPropsInclude & AriaHaspopupPropsInclude & AriaLabelPropsInclude & TextClosePropsInclude & ModelPropsOpen & {
    /** Whether the window is open. */
    open?: boolean;
    /** Whether the window is disabled. */
    disabled?: boolean;
    /** Hook called during window preparation. */
    preparation?(): NormalOrPromise<void>;
    /** Hook called before the window starts opening. */
    beforeOpening?(): NormalOrPromise<boolean>;
    /** Hook called while the window is opening. */
    opening?(): NormalOrPromise<boolean>;
    /** Hook called before the window starts closing. */
    beforeClosing?(): NormalOrPromise<boolean>;
    /** Hook called while the window is closing. */
    closing?(): NormalOrPromise<boolean>;
    /** Whether to enable the context menu. */
    contextmenu?: boolean;
    /** Whether to enable static mode. */
    staticMode?: boolean;
    /** The element over which the window is displayed. */
    overElement?: ElementOrString<HTMLElement>;
    /** Whether to automatically close the window. */
    autoClose?: boolean;
    /** Whether the window is persistent (cannot be closed by clicking outside). */
    persistent?: boolean;
    /** Whether to use a flash effect. */
    flash?: boolean;
    /** Whether the window should be in the DOM. */
    inDom?: boolean;
    /** Indent from the control element. */
    indent?: number;
    /** Whether to show a divider. */
    divider?: boolean;
    /** Whether to show a close button. */
    closeButton?: boolean;
    /** Icon for the close button. */
    iconClose?: IconValue<Icon>;
    /** Whether the window is inert. */
    inert?: boolean;
    /** Whether to automatically manage tab index. */
    autoTabIndex?: boolean;
    /** Whether to disable returning focus to the previous element on close. */
    disableFocusReturn?: boolean;
    /** Whether to close the window on Esc key press. */
    closeOnEsc?: boolean;
    /** Whether to open the window on Arrow Down key press. */
    openOnArrowDown?: boolean;
    /** Showcase (embedded) display mode: renders inside the current parent element and cannot be closed by user actions (clicks, scrim, close, or Escape). */
    embedded?: boolean;
};
/** Window properties combining basic and token configurations. @keywords window props properties */
export type WindowProps = WindowPropsBasic & WindowPropsToken;
/** Default property values for the Window component. @keywords window defaults default values */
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