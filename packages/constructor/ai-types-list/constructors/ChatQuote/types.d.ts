// md5:7206bce210881e62ce79efb3a97dc7f8 true
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
export type ChatQuoteComponents = IconComponentInclude;
/** Available events for chat quote. @keywords chat quote events click remove */
export type ChatQuoteEmits = {
    /** Triggered when the quote body is clicked. @keywords click quote activation */
    click: [item: ChatQuoteItem];
    /** Triggered when the remove button is clicked. @keywords remove quote delete */
    remove: [item: ChatQuoteItem];
};
/** Exposed methods for chat quote. @keywords chat quote expose getItem */
export interface ChatQuoteExpose extends ConstrExpose<HTMLDivElement, object> {
    /** Returns normalized quote item data. @keywords getItem quote data */
    getItem(): ChatQuoteItem;
}
/** Available slots for chat quote. @keywords chat quote slots default author */
export interface ChatQuoteSlots {
    /** Custom quote text content. @keywords slot default text content */
    default?(props: ChatQuoteSlotData): any;
    /** Custom author header content. @keywords slot author header */
    author?(props: ChatQuoteSlotData): any;
}
/** CSS class map for chat quote elements. @keywords chat quote classes styles */
export type ChatQuoteClasses = {
    /** Root element class. @keywords root main class */
    main: ConstrClass;
    icon: string;
    body: string;
    author: string;
    text: string;
    remove: string;
};