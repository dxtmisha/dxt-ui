// md5:7895959fdae65556c4a65b1735e0980c true
export declare const propsValues: { palette: string[] };
type PropsToken = {
    disabled?: boolean;
    unread?: boolean;
    palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black';
};
/** Incoming props for the NotificationItem component. @keywords NotificationItem props type, notification item, palette, unread, disabled */
export type NotificationItemProps = NotificationItemPropsBasic<IconProps, ButtonProps, AvatarProps> & PropsToken;
export declare const defaults: Record<never, never>;