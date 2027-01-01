// md5:8242d363e42e94d5b1f014fe6eb3edd0 true
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
/** Connected components required for the notification list. @keywords notification list components */
export type NotificationListComponents = ButtonComponentInclude & NotificationItemComponentInclude;
/** Events emitted by the notification list. @keywords notification list events emits */
export type NotificationListEmits = {
    /** A notification was selected. @keywords select notification */
    select: [id: NotificationItemId, item: NotificationListData];
    /** A notification dismiss button was pressed. @keywords remove dismiss notification */
    remove: [id: NotificationItemId, item: NotificationListData];
    /** All notifications should be marked as read. @keywords readAll mark read notifications */
    readAll: [];
};
/** Public exposed API of the notification list. @keywords notification list expose */
export interface NotificationListExpose extends ConstrExpose<HTMLDivElement, object> {
}
/** Available slots of the notification list. @keywords notification list slots */
export interface NotificationListSlots {
    /** Content rendered after the list, e.g. a link to all notifications. @keywords default slot footer */
    default?(): any;
    /** Empty state content. @keywords empty slot */
    empty?(): any;
    /** Custom notification icon. @keywords icon slot */
    icon?(props: NotificationListSlotData): any;
    /** Replaces the notification description text. @keywords description slot */
    description?(props: NotificationListSlotData): any;
    /** Notification action buttons. @keywords actions slot buttons */
    actions?(props: NotificationListSlotData): any;
}
/** CSS class map for the notification list. @keywords notification list classes */
export type NotificationListClasses = {
    /** Root element classes. @keywords main root */
    main: ConstrClass;
    /** Header element class. @keywords header */
    header: string;
    /** Title element class. @keywords title */
    title: string;
    /** "Mark all read" element class. @keywords readAll */
    readAll: string;
    /** List element class. @keywords list */
    list: string;
    /** Item element class. @keywords item */
    item: string;
    /** Empty state element class. @keywords empty */
    empty: string;
};