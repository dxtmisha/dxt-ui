// md5:dfd9b794c9f08c41b1ab497d8554685b true
import type { RouteLocationRaw } from 'vue-router';
import type { ConstrHrefProps } from '@dxtmisha/functional';
export type EventClickTarget = '_blank' | '_self' | '_parent' | '_top' | (string & {});
/** Resolved link bindings including target and rel attributes. @keywords href link target rel navigation */
export type EventClickHrefProps = ConstrHrefProps & {
    target?: EventClickTarget;
    rel?: string;
};
/** Value object carrying click event metadata (type, value, detail). @keywords click event value detail */
export type EventClickValue = {
    type: string;
    value: any;
    detail: Record<string, any> | undefined;
};
/** Click event emit signatures for full, lightweight, and navigation clicks. @keywords click emits clickLite clickTo */
export type EventClickEmits = {
    click: [event: MouseEvent, value: EventClickValue];
    clickLite: [value: EventClickValue];
    clickTo: [value: EventClickValue];
};
/** Exposed methods to access click event value and detail. @keywords expose getValue getDetail click */
export interface EventClickExpose {
    getValue: () => EventClickValue['value'] | undefined;
    getDetail: () => EventClickValue['detail'] | undefined;
}
/** Props configuring click navigation, href, target, and payload. @keywords props click to href target value detail index */
export type EventClickProps = {
    to?: string | RouteLocationRaw;
    href?: string;
    target?: EventClickTarget;
    value?: EventClickValue['value'];
    detail?: EventClickValue['detail'];
    index?: number | string;
};