// md5:c9f1260c92b81b13ba48902c93b98771 true
import type { ConstrBind } from '@dxtmisha/functional';
/** NotificationItem design token properties. @keywords notification item design tokens disabled unread */
type NotificationItemPropsToken = {
    disabled?: boolean;
    unread?: boolean;
};
/** Basic properties of the NotificationItem component. @keywords notification item props basic */
export type NotificationItemPropsBasic<Icon extends IconPropsBasic = IconPropsBasic, Button extends ButtonPropsBasic = ButtonPropsBasic, Avatar extends AvatarPropsBasic = AvatarPropsBasic> = EventClickProps & ButtonPropsInclude<Button> & IconPropsInclude<Icon> & TextClosePropsInclude & TextUnreadPropsInclude & {
    /** Notification identifier. @keywords id notification */
    id?: NotificationItemId;
    /** Headline. @keywords headline title notification */
    headline?: string;
    /** Text of the notification. @keywords description text notification */
    description?: string;
    /** Formatted time. @keywords time notification */
    time?: string;
    /** Full date and time for the 'title' attribute. @keywords time title tooltip date */
    timeTitle?: string;
    /** Avatar image URL or Avatar properties, used instead of the icon. @keywords avatar image url */
    avatar?: string | ConstrBind<Avatar>;
    /** Additional attributes for Avatar. @keywords avatar attrs */
    avatarAttrs?: ConstrBind<Avatar>;
    /** Shows the dismiss button. @keywords removable dismiss close */
    removable?: boolean;
    /** Hides the notification by itself when the dismiss button is pressed. @keywords autoHide dismiss */
    autoHide?: boolean;
    /** Icon of the dismiss button. @keywords icon remove dismiss close */
    iconRemove?: IconValue<Icon>;
};
/** Incoming NotificationItem properties. @keywords notification item props incoming */
export type NotificationItemProps = NotificationItemPropsBasic & NotificationItemPropsToken;
/** Default values for NotificationItem properties. @keywords notification item defaults */
export declare const defaultsNotificationItem: {
    iconRemove: string;
};