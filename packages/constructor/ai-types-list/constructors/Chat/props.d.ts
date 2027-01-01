// md5:c827906b496eea4632868fa96d55fa0b true
type ChatPropsToken = {
    layout?: 'bubbles' | 'feed';
    compact?: boolean;
    bordered?: boolean;
    fullHeight?: boolean;
};
/** Basic properties of the Chat component. @keywords chat props basic */
export type ChatPropsBasic<Icon extends IconPropsBasic = IconPropsBasic, Button extends ButtonPropsBasic = ButtonPropsBasic, Badge extends BadgePropsBasic = BadgePropsBasic, Scrollbar extends ScrollbarPropsBasic = ScrollbarPropsBasic, ChatMessage extends ChatMessagePropsBasic = ChatMessagePropsBasic, ChatComposer extends ChatComposerPropsBasic = ChatComposerPropsBasic> = BadgePropsInclude<Badge> & ButtonPropsInclude<Button> & ChatComposerPropsInclude<ChatComposer> & ChatMessagePropsInclude<ChatMessage> & ScrollbarPropsInclude<Scrollbar> & TextChatPropsInclude & TextChatScrollBottomPropsInclude & TextChatTypingPropsInclude & TextDropzonePropsInclude & {
    /** Declarative list of messages rendered in the thread. @keywords messages thread list */
    messages?: ChatMessageItem[];
    /** Starter prompt suggestions shown in the empty state. @keywords suggestions empty state prompts */
    suggestions?: ChatChoiceOption[];
    /** Empty state heading text. @keywords empty title heading */
    emptyTitle?: string;
    /** Empty state supporting description. @keywords empty description text */
    emptyDescription?: string;
    /** Shows active typing or thinking status bar. @keywords typing status thinking */
    typing?: boolean;
    /** Custom text shown in the typing status bar. @keywords typing text status */
    typingText?: string;
    /** Number of unread messages on the scroll-to-bottom button. @keywords unread count scroll bottom */
    unreadCount?: number;
    /** Automatically groups consecutive messages from the same author. @keywords auto group messages author */
    autoGroup?: boolean;
    /** Automatically scrolls to bottom when new messages arrive while at bottom. @keywords auto scroll bottom messages */
    autoScroll?: boolean;
    /** Shows scroll-to-bottom button when scrolled away from bottom. @keywords show scroll bottom button */
    showScrollBottom?: boolean;
    /** Distance in pixels from bottom still considered at bottom. @keywords scroll bottom threshold distance */
    scrollBottomThreshold?: number;
    /** Duration in milliseconds of jump-to-message highlight. @keywords highlight duration message jump */
    highlightDuration?: number;
    /** Enables full-chat drag-and-drop file overlay. @keywords droppable drag drop files overlay */
    droppable?: boolean;
    /** Automatically renders embedded ChatComposer in footer when no footer slot is provided. @keywords show composer footer embedded */
    showComposer?: boolean;
    /** Icon for the scroll-to-bottom floating button. @keywords icon scroll bottom button */
    iconScrollBottom?: IconValue<Icon>;
};
export type ChatProps = ChatPropsBasic & ChatPropsToken;
/** Default values for Chat properties. @keywords chat defaults */
export declare const defaultsChat: ChatProps;