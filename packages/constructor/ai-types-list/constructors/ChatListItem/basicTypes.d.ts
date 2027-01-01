// md5:853b871e273f9baa9b0474d80c52f62f true
import type { ConstrBind } from '@dxtmisha/functional';
export type ChatListItemId = string | number;
/** Data passed to ChatListItem slots. @keywords chat list item slot data */
export type ChatListItemSlotData = {
    /** Conversation identifier. */
    id?: ChatListItemId;
    /** Interlocutor or group name. */
    name?: string;
    /** Last message preview. */
    message?: string;
    /** Last message time. */
    time?: string;
    /** Unread message count. */
    unread: number;
    /** Whether the conversation is selected. */
    selected: boolean;
};
export type ChatListItemComponentInclude = {
    /** ChatListItem component configuration. */
    chatListItem?: object;
};
/** Props for embedding ChatListItem rows. @keywords chat list item props include */
export type ChatListItemPropsInclude<Item extends ChatListItemPropsBasic = ChatListItemPropsBasic> = {
    /** Shared attributes for every row. */
    itemAttrs?: ConstrBind<Item>;
};