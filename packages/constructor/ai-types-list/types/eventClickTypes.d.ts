// md5:3a5749b5af3fdbdea392cabf08a86380 true
import type { RouteLocationRaw } from 'vue-router';
/** Click event payload containing event type, value, and details @keywords click event value payload */
export type EventClickValue = {
    type: string;
    value: any;
    detail: Record<string, any> | undefined;
};
/** Emitted events for click handling @keywords click emits event */
export type EventClickEmits = {
    /** Full click event with MouseEvent @keywords click mouse event */
    click: [event: MouseEvent, value: EventClickValue];
    /** Lightweight click event without MouseEvent @keywords click lite event */
    clickLite: [value: EventClickValue];
};
/** Exposed methods for accessing click event data @keywords click expose methods */
export interface EventClickExpose {
    /** Returns the click event value @keywords getValue click value */
    getValue: () => EventClickValue['value'] | undefined;
    /** Returns the click event details @keywords getDetail click detail */
    getDetail: () => EventClickValue['detail'] | undefined;
}
/** Props for configuring click event and navigation behavior @keywords click props navigation */
export type EventClickProps = {
    /** Navigation target route @keywords route navigation to */
    to?: string | RouteLocationRaw;
    href?: string;
    value?: EventClickValue['value'];
    detail?: EventClickValue['detail'];
    index?: number | string;
};