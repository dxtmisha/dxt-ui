// md5:c9d9388d720887c10d6f7357d898c19b true
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
/** Components that must be connected for the ticker to work. @keywords ticker components button include */
export type TickerComponents = ButtonComponentInclude;
/** Available ticker events: item click and pause state change. @keywords ticker events click update:paused */
export type TickerEmits = {
    click: [
        event: MouseEvent,
        item: TickerItem
    ];
    'update:paused': [
        paused: boolean
    ];
};
/** Exposed ticker API. @keywords ticker expose api */
export interface TickerExpose extends ConstrExpose<HTMLDivElement, object> {
}
/** Available ticker slots. @keywords ticker slots label item */
export interface TickerSlots {
    /** Replaces the label. @keywords slot label */
    label?(props: Record<string, never>): any;
    /** Replaces the text of a news item. @keywords slot item news */
    item?(props: TickerItem): any;
}
/** CSS classes of the ticker elements. @keywords ticker classes css */
export type TickerClasses = {
    main: ConstrClass;
    label: string;
    viewport: string;
    track: string;
    list: string;
    item: string;
    link: string;
    button: string;
};