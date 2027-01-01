// md5:22124feac146b4aaa261d6af5ffb35f9 true
import type { ConstrBind } from '@dxtmisha/functional';
export type NotificationItemId = string | number;
/** Data passed to the NotificationItem slots @keywords notification slot data */
export type NotificationItemSlotData = {
    id?: NotificationItemId;
    headline?: string;
    description?: string;
    time?: string;
};
/** Component map for including the NotificationItem component @keywords notification component include */
export type NotificationItemComponentInclude = {
    notificationItem?: object;
};
/** Props used to embed NotificationItem rows @keywords notification props include */
export type NotificationItemPropsInclude<Item extends NotificationItemPropsBasic = NotificationItemPropsBasic> = {
    itemAttrs?: ConstrBind<Item>;
};