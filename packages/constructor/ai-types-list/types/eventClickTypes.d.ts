// md5:55c408f2a51e8ff604a8a203902d6207 true
import type { RouteLocationRaw } from 'vue-router';

/** Value object for click events. @keywords click event value detail */
export type EventClickValue = {
    /** Event type. */
    type: string;
    /** Event value. */
    value: any;
    /** Additional event details. */
    detail: Record<string, any> | undefined;
};

/** Emits for click event handling. @keywords emits click clickLite clickTo */
export type EventClickEmits = {
    /** Full click event with MouseEvent. */
    click: [event: MouseEvent, value: EventClickValue];
    /** Lightweight click event. */
    clickLite: [value: EventClickValue];
    /** Navigation via the `to` property requested. */
    clickTo: [value: EventClickValue];
};

/** Exposed properties for click functionality. @keywords expose getValue getDetail */
export interface EventClickExpose {
    /** Returns the click event value. @keywords getValue value */
    getValue: () => EventClickValue['value'] | undefined;
    /** Returns the click event detail. @keywords getDetail detail */
    getDetail: () => EventClickValue['detail'] | undefined;
}

/** Props for click event handling. @keywords props click to href value detail index */
export type EventClickProps = {
    /** Navigation target (string or route object). */
    to?: string | RouteLocationRaw;
    /** Click event href. */
    href?: string;
    /** Click event value. */
    value?: EventClickValue['value'];
    /** Additional click event details. */
    detail?: EventClickValue['detail'];
    /** Item index. */
    index?: number | string;
};