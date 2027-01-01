// md5:5b609eb0133b34a4de7299b6f01a0962 true
type NotificationListPropsToken = {};
/** Basic properties for NotificationList component. @keywords NotificationList props basic list notifications */
export type NotificationListPropsBasic<Button extends ButtonPropsBasic = ButtonPropsBasic, NotificationItem extends NotificationItemPropsBasic = NotificationItemPropsBasic> = AriaLabelPropsInclude & ButtonPropsInclude<Button> & NotificationItemPropsInclude<NotificationItem> & TextMarkAllReadPropsInclude & TextNotificationEmptyPropsInclude & TextNotificationsPropsInclude & {
    /** List of notifications. @keywords list notifications data */
    list?: readonly NotificationListData[];
    /** Hide header with title and read-all button. @keywords header hide */
    headerHide?: boolean;
    /** Hide read-all button. @keywords readAll hide */
    readAllHide?: boolean;
    /** Auto-hide notification when its dismiss button is pressed. @keywords autoHide dismiss */
    autoHide?: boolean;
};
/** Incoming properties for NotificationList. @keywords NotificationList props incoming */
export type NotificationListProps = NotificationListPropsBasic & NotificationListPropsToken;
/** Default values for NotificationList properties. @keywords defaults NotificationList */
export declare const defaultsNotificationList: {};