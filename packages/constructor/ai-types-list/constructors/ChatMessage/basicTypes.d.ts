// md5:09dd149afc067e4cf3ff68fcb0e46feb true
import type { ConstrBind } from '@dxtmiha/functional';
/** Action item descriptor rendered in the ChatMessage footer bar @keywords chatMessage action button descriptor */
export interface ChatMessageActionDescriptor {
    /** Action key @keywords key */
    key: 'copy' | 'quote' | 'regenerate' | 'like' | 'dislike' | 'edit' | 'retry';
    /** Icon name @keywords icon */
    icon: IconValue | undefined;
    /** Accessible button label @keywords label aria */
    label: string | undefined;
    /** Active toggle state for aria-pressed @keywords active toggle */
    active?: boolean;
    /** Click callback @keywords click onClick */
    onClick: () => void;
}
/** Semantic author role of a chat message @keywords role author chatMessage */
export type ChatMessageRole = 'user' | 'assistant' | 'operator' | 'system';
/** Horizontal alignment of a chat message @keywords align horizontal chatMessage */
export type ChatMessageAlign = 'incoming' | 'outgoing' | 'center';
/** Visual presentation layout of a chat message @keywords layout bubbles feed chatMessage */
export type ChatMessageLayout = 'bubbles' | 'feed';
/** Delivery or AI generation lifecycle status @keywords status sending streaming error chatMessage */
export type ChatMessageStatus = 'sending' | 'sent' | 'delivered' | 'read' | 'thinking' | 'streaming' | 'error';
/** Feedback rating applied to a message @keywords feedback like dislike chatMessage */
export type ChatMessageFeedback = 'like' | 'dislike' | undefined;
/** Placement of the message timestamp @keywords time placement meta footer chatMessage */
export type ChatMessageTimePlacement = 'meta' | 'footer';
/** Declarative message item used by Chat to render a ChatMessage list @keywords chatMessage item message list */
export interface ChatMessageItem {
    /** Unique message identifier @keywords id */
    id: string;
    /** Semantic author role @keywords role */
    role?: ChatMessageRole;
    /** Optional explicit alignment override @keywords align */
    align?: ChatMessageAlign;
    /** Display author name @keywords authorName */
    authorName?: string;
    /** Optional author badge text (e.g. AI, Operator) @keywords authorBadge badge */
    authorBadge?: string;
    /** Avatar image URL or Avatar props @keywords avatar */
    avatar?: string | ConstrBind;
    /** Message text body @keywords content text */
    content?: string;
    /** Formatted timestamp string @keywords time */
    time?: string;
    /** Full timestamp for tooltip/title @keywords timeTitle tooltip title */
    timeTitle?: string;
    /** Delivery or generation status @keywords status */
    status?: ChatMessageStatus;
    /** Quoted references attached to the message @keywords quotes citation */
    quotes?: ChatQuoteItem[];
    /** Files or images attached to the message @keywords attachments files images */
    attachments?: ChatAttachmentItem[];
    /** Structured AI/operator choices block @keywords choices suggestions */
    choices?: ChatChoicesProps;
    /** Current user feedback state @keywords feedback */
    feedback?: ChatMessageFeedback;
    /** Whether message is grouped with previous message from same author @keywords grouped */
    grouped?: boolean;
    /** Whether message is temporarily highlighted @keywords highlighted */
    highlighted?: boolean;
    /** Enable copy button @keywords copyable copy */
    copyable?: boolean;
    /** Enable quote/reply button @keywords quotable quote reply */
    quotable?: boolean;
    /** Enable regenerate button @keywords regeneratable regenerate */
    regeneratable?: boolean;
    /** Enable like/dislike feedback buttons @keywords feedbackable like dislike */
    feedbackable?: boolean;
    /** Enable edit button @keywords editable edit */
    editable?: boolean;
    /** Enable retry button @keywords retryable retry */
    retryable?: boolean;
}
/** Scoped data exposed to ChatMessage slots @keywords chatMessage slot data */
export interface ChatMessageSlotData {
    /** Message identifier @keywords id */
    id?: string;
    /** Semantic author role @keywords role */
    role: ChatMessageRole;
    /** Resolved horizontal alignment @keywords align */
    align: ChatMessageAlign;
    /** Message text content @keywords content */
    content?: string;
    /** Active status @keywords status */
    status?: ChatMessageStatus;
    /** Whether text was recently copied @keywords copied */
    copied: boolean;
    /** Active feedback @keywords feedback */
    feedback: ChatMessageFeedback;
}
/** Dependency registration type for parent components embedding ChatMessage @keywords componentInclude dependency */
export type ChatMessageComponentInclude = {
    /** ChatMessage component configuration @keywords chatMessage config */
    chatMessage?: object;
};
/** Props for embedding ChatMessage attributes inside another component @keywords props include attrs chatMessage */
export type ChatMessagePropsInclude<Message extends ChatMessagePropsBasic = ChatMessagePropsBasic> = {
    /** Bound attributes passed directly to ChatMessage @keywords chatMessageAttrs attrs */
    chatMessageAttrs?: ConstrBind<Message>;
};