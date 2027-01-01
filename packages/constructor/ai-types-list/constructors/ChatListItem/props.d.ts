// md5:53efe8c9f6ddeb81ff6f172479c6484d true
import type { ConstrBind } from '@dxtmisha/functional';
type ChatListItemPropsToken = {
    disabled?: boolean;
    selected?: boolean;
};
/** Basic properties of the ChatListItem component. @keywords chat-list-item props avatar badge message unread typing conversation */
export type ChatListItemPropsBasic<Avatar extends AvatarPropsBasic = AvatarPropsBasic, Badge extends BadgePropsBasic = BadgePropsBasic> = EventClickProps & SkeletonPropsInclude & TextChatTypingPropsInclude & TextUnreadPropsInclude & {
    /** Conversation identifier. @keywords id conversation chat */
    id?: ChatListItemId;
    /** Name of the interlocutor or group. @keywords name interlocutor group chat */
    name?: string;
    /** Avatar image URL or Avatar properties. @keywords avatar image url */
    avatar?: string | ConstrBind<Avatar>;
    /** Last message preview. @keywords message last preview */
    message?: string;
    /** Formatted time of the last message. @keywords time last message formatted */
    time?: string;
    /** Full date and time for the 'title' attribute. @keywords time title date tooltip */
    timeTitle?: string;
    /** Number of unread messages. @keywords unread count messages badge */
    unread?: number;
    /** Shows typing state instead of the message. @keywords typing state indicator */
    typing?: boolean;
    /** Additional attributes for Avatar. @keywords avatar-attrs avatar bind */
    avatarAttrs?: ConstrBind<Avatar>;
    /** Additional attributes for Badge. @keywords badge-attrs badge bind */
    badgeAttrs?: ConstrBind<Badge>;
};
export type ChatListItemProps = ChatListItemPropsBasic & ChatListItemPropsToken;
/** Empty default configuration for ChatListItem. @keywords defaults chat-list-item */
export declare const defaultsChatListItem: {};