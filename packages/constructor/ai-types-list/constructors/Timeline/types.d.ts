// md5:39ddee17f4d03bcc2c81fa2dc6c86781 true
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
/** Connected components required for the timeline. @keywords timeline components */
export type TimelineComponents = IconComponentInclude;
/** Available timeline events. @keywords timeline events */
export type TimelineEmits = {};
/** Timeline exposed API. @keywords timeline expose */
export interface TimelineExpose extends ConstrExpose<HTMLOListElement, object> {}
/** Available timeline slots. @keywords timeline slots */
export interface TimelineSlots {
    /** Default slot appended inside the list after items. */
    default?(): any;
    /** Custom full item slot. */
    item?(props: TimelineSlotData): any;
    /** Custom dot/node slot. */
    dot?(props: TimelineSlotData): any;
    /** Custom timestamp slot. */
    timestamp?(props: TimelineSlotData): any;
    /** Custom label slot. */
    label?(props: TimelineSlotData): any;
    /** Custom description slot. */
    description?(props: TimelineSlotData): any;
    /** Custom pending item content slot. */
    pending?(): any;
}
/** Timeline CSS class names map. @keywords timeline classes */
export type TimelineClasses = {
    main: ConstrClass;
    list: string;
    item: string;
    rail: string;
    dot: string;
    icon: string;
    connector: string;
    content: string;
    header: string;
    timestamp: string;
    label: string;
    caption: string;
    description: string;
    pending: string;
};