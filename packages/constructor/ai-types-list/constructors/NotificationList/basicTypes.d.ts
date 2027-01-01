// md5:b85323277c72f2e2c3b5c6b0d6982579 true
/** Single notification entry in a NotificationList. @keywords notification list item unread disabled */
export type NotificationListData = NotificationItemPropsBasic & {
    /** Unique notification identifier within the list. @keywords notification id unique */
    id: NotificationItemId;
    /** Marks the notification as unread. @keywords unread notification status */
    unread?: boolean;
    /** Disables selection of the notification. @keywords disabled notification select */
    disabled?: boolean;
};
/** Data passed to NotificationList row slots. @keywords notification list slot data row */
export type NotificationListSlotData = NotificationItemSlotData;