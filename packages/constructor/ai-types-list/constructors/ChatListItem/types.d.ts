// md5:996e62fbe537abfa8848cd18648b8a57 true
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
export type ChatListItemComponents = AvatarComponentInclude & BadgeComponentInclude;
export type ChatListItemEmits = EventClickEmits;
export interface ChatListItemExpose extends ConstrExpose<HTMLElement, object> {}
/** Available slot definitions for the chat list item. @keywords chat list item slots */
export interface ChatListItemSlots {
    /** Replaces the last message preview. @keywords default slot last message preview */
    default?(props: ChatListItemSlotData): any;
    /** Custom avatar. @keywords avatar slot custom avatar */
    avatar?(props: ChatListItemSlotData): any;
    /** Extra marks next to the time, e.g. pinned. @keywords meta slot pinned time marks */
    meta?(props: ChatListItemSlotData): any;
}
/** CSS class map for chat list item sub-elements. @keywords chat list item classes css */
export type ChatListItemClasses = {
    /** Root element classes. @keywords main root classes */
    main: ConstrClass;
    /** Avatar element classes. @keywords avatar classes */
    avatar: string;
    /** Content wrapper classes. @keywords content classes */
    content: string;
    /** Header container classes. @keywords header classes */
    header: string;
    /** Name text classes. @keywords name classes */
    name: string;
    /** Time text classes. @keywords time classes */
    time: string;
    /** Body container classes. @keywords body classes */
    body: string;
    /** Message text classes. @keywords message classes */
    message: string;
    /** Badge container classes. @keywords badge classes */
    badge: string;
    /** Status indicator classes. @keywords status classes */
    status: string;
};