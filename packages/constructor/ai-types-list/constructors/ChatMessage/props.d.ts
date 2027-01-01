// md5:a8ff54e73a82ecfa7a250b9d096c61a2 true
import type { ConstrBind } from '@dxtmisha/functional';
/** ChatMessage design tokens: role, alignment, layout, status and state flags. @keywords chat message token props role align layout status */
type ChatMessagePropsToken = {
    role?: 'user' | 'assistant' | 'operator' | 'system';
    align?: 'incoming' | 'outgoing' | 'center';
    layout?: 'bubbles' | 'feed';
    status?: 'sending' | 'sent' | 'delivered' | 'read' | 'thinking' | 'streaming' | 'error';
    grouped?: boolean;
    highlighted?: boolean;
    selected?: boolean;
};
/** Basic properties of the ChatMessage component: message data, actions, icons and attachments. @keywords chat message props basic actions icons attachments */
export type ChatMessagePropsBasic<Icon extends IconPropsBasic = IconPropsBasic, Button extends ButtonPropsBasic = ButtonPropsBasic, Avatar extends AvatarPropsBasic = AvatarPropsBasic, Badge extends BadgePropsBasic = BadgePropsBasic, ChatQuote extends ChatQuotePropsBasic = ChatQuotePropsBasic, ChatChoices extends ChatChoicesPropsBasic = ChatChoicesPropsBasic, InputFileItem extends InputFileItemPropsBasic = InputFileItemPropsBasic> = ButtonPropsInclude<Button> & ChatQuotePropsInclude<ChatQuote> & ChatChoicesPropsInclude<ChatChoices> & InputFileItemPropsInclude<InputFileItem> & SkeletonPropsInclude & TextChatThinkingPropsInclude & TextCopiedClipboardPropsInclude & TextCopyPropsInclude & TextDislikePropsInclude & TextEditPropsInclude & TextErrorPropsInclude & TextLikePropsInclude & TextQuotePropsInclude & TextRegeneratePropsInclude & TextReplyPropsInclude & TextRetryPropsInclude & {
    /** Unique message identifier */
    id?: string;
    /** Author display name */
    authorName?: string;
    /** Author role badge label (e.g., AI, Operator) */
    authorBadge?: string;
    /** Avatar image URL or Avatar props */
    avatar?: string | ConstrBind<Avatar>;
    /** Additional Avatar attributes */
    avatarAttrs?: ConstrBind<Avatar>;
    /** Additional Badge attributes */
    badgeAttrs?: ConstrBind<Badge>;
    /** Message text content */
    content?: string;
    /** Formatted timestamp string */
    time?: string;
    /** Full date/time value for the title attribute */
    timeTitle?: string;
    /** Placement of the timestamp (`meta` header or `footer` action bar) */
    timePlacement?: ChatMessageTimePlacement;
    /** Quoted references attached to the message */
    quotes?: ChatQuoteItem[];
    /** Attached files or images */
    attachments?: ChatAttachmentItem[];
    /** Structured question with ready-made choices */
    choices?: ChatChoicesProps;
    /** Show copy action button */
    copyable?: boolean;
    /** Show quote/reply action button */
    quotable?: boolean;
    /** Show floating quote button when text inside the message is selected */
    quotableSelection?: boolean;
    /** Show regenerate action button */
    regeneratable?: boolean;
    /** Show like/dislike feedback buttons */
    feedbackable?: boolean;
    /** Current feedback rating */
    feedback?: ChatMessageFeedback;
    /** Show edit action button */
    editable?: boolean;
    /** Show retry action button (defaults to true when status is `error`) */
    retryable?: boolean;
    /** Delay in milliseconds before the copied indicator resets */
    delayHide?: number;
    /** Copy button icon */
    iconCopy?: IconValue<Icon>;
    /** Copied confirmation icon */
    iconCopied?: IconValue<Icon>;
    /** Quote/reply button icon */
    iconQuote?: IconValue<Icon>;
    /** Regenerate button icon */
    iconRegenerate?: IconValue<Icon>;
    /** Like button icon */
    iconLike?: IconValue<Icon>;
    /** Dislike button icon */
    iconDislike?: IconValue<Icon>;
    /** Edit button icon */
    iconEdit?: IconValue<Icon>;
    /** Retry button icon */
    iconRetry?: IconValue<Icon>;
};
/** Incoming ChatMessage properties: basic props combined with design tokens. @keywords chat message props */
export type ChatMessageProps = ChatMessagePropsBasic & ChatMessagePropsToken;
/** Default values for ChatMessage properties. @keywords chat message defaults */
export declare const defaultsChatMessage: ChatMessageProps;