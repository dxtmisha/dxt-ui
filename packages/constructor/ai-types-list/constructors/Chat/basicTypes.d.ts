// md5:2cf5ea6c8a06447f7485275a9d289c57 true
import type { ConstrBind } from '@dxtmisha/functional';

export interface ChatSlotData {
    /** Whether the message thread is empty */
    isEmpty: boolean;
    /** Whether the scroll position is at the bottom */
    atBottom: boolean;
    /** Whether files are currently dragged over the chat */
    dragging: boolean;
    /** Number of unread messages while scrolled up */
    unreadCount: number;
    /** Message ID currently highlighted after jumping from a quote */
    highlightedMessageId?: string;
    /** Scrolls the thread to the latest message */
    scrollToBottom: (behavior?: ScrollBehavior) => void;
    /** Scrolls to and highlights a message by ID */
    scrollToMessage: (messageId: string) => void;
}

/** Dependency registration type for parent components embedding Chat */
export type ChatComponentInclude = {
    /** Chat component configuration */
    chat?: object;
};

/** Props for embedding Chat attributes inside another component */
export type ChatPropsInclude<ChatPropsItem extends ChatPropsBasic = ChatPropsBasic> = {
    /** Bound attributes passed directly to Chat */
    chatAttrs?: ConstrBind<ChatPropsItem>;
};