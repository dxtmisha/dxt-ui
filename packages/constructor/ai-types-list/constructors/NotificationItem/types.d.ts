// md5:4d6d759b9342f1a9746d7fb5cb0b1782 true
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
export type NotificationItemComponents = AvatarComponentInclude & ButtonComponentInclude & IconComponentInclude;
/** Available events for notification item. @keywords notification item events remove click */
export type NotificationItemEmits = EventClickEmits & {
    /** Dismiss button pressed. @keywords notification item remove dismiss */
    remove: [id?: NotificationItemId];
};
export interface NotificationItemExpose extends ConstrExpose<HTMLDivElement, object> {}
/** Available slots for notification item. @keywords notification item slots default icon actions */
export interface NotificationItemSlots {
    /** Replaces notification description. @keywords notification item default slot description */
    default?(props: NotificationItemSlotData): any;
    /** Custom icon or picture. @keywords notification item icon slot */
    icon?(props: NotificationItemSlotData): any;
    /** Notification action buttons outside clickable area. @keywords notification item actions slot buttons */
    actions?(props: NotificationItemSlotData): any;
}
/** CSS class map for notification item subclasses. @keywords notification item classes */
export type NotificationItemClasses = {
    /** Root element classes. @keywords notification item main class */
    main: ConstrClass;
    area: string;
    icon: string;
    content: string;
    title: string;
    description: string;
    time: string;
    status: string;
    actions: string;
    remove: string;
    /** Wrapper for area and buttons. @keywords notification item body class */
    body: string;
};