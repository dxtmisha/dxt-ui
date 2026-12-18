// md5:ad05a4399baa9894be053b58d86f20da true
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
export type WindowComponents = ScrollbarComponentInclude & ButtonComponentInclude & ImageComponentInclude;
export type WindowEmits = ScrollbarEmitsInclude & ImageEmitsInclude & ModelEmitsOpen & {
    /** Window event triggered on state change @keywords window, emit, state */
    window: [options: WindowEmitOptions];
};
/** Window component exposed API @keywords window, expose, api */
export interface WindowExpose extends ConstrExpose<HTMLDivElement, object> {
    /** Unique identifier of the window @keywords id, window, get */
    getId(): string | undefined;
    /** Reactive state of window visibility @keywords open, visibility, state */
    getOpen(): boolean;
    /** Control item data for window management @keywords control, item, window */
    getControl(): WindowControlItem | undefined;
    /** Sets window open state @keywords open, set, state */
    setOpen(open: boolean): Promise<void>;
    /** Transitions window to opening state @keywords open, show, window */
    toOpen(): Promise<void>;
    /** Transitions window to closing state @keywords close, hide, window */
    toClose(): Promise<void>;
    /** Toggles window visibility @keywords toggle, open, close */
    toggle(): Promise<void>;
}
export interface WindowSlots {
    /** Control slot for window management @keywords slot, control */
    control?(props: WindowControlItem): any;
    /** Title slot for window header @keywords slot, title, header */
    title?(props: WindowControlItem): any;
    /** Footer slot for window bottom @keywords slot, footer */
    footer?(props: WindowControlItem): any;
    /** Default slot for main content @keywords slot, default, content */
    default?(props: WindowControlItem): any;
}
export type WindowClasses = {
    main: ConstrClass;
    body: string;
    bodyGroup: string;
    bodyContext: string;
    control: string;
    image: string;
    close: string;
    teleport: string;
};