// md5:26424e6c0f207ebf282940f1c94f4cb0 true
/** Component dependencies for ChatMessage, including avatar and badge configurations. @keywords chat message components avatar badge dependencies */
export type ChatMessageComponents = ButtonComponentInclude & ChatChoicesComponentInclude & ChatQuoteComponentInclude & IconComponentInclude & InputFileItemComponentInclude & {
    avatar?: object;
    badge?: object;
};
/** Events emitted by ChatMessage, including user actions and forwarded ChatChoices events. @keywords chat message emits events copy quote feedback choices */
export type ChatMessageEmits = {
    /** Emitted after message text is copied. */
    copy: [value: string, id?: string];
    /** Emitted when quoting the whole message or a selected excerpt. */
    quote: [item: ChatQuoteItem];
    /** Emitted when clicking a quoted reference inside the message. */
    quoteClick: [item: ChatQuoteItem];
    /** Emitted when clicking regenerate. */
    regenerate: [id?: string];
    /** Emitted when toggling like/dislike feedback. */
    feedback: [value: ChatMessageFeedback, id?: string];
    /** Emitted when clicking edit. */
    edit: [id?: string];
    /** Emitted when clicking retry. */
    retry: [id?: string];
    /** Emitted when clicking an attachment. */
    attachmentClick: [item: ChatAttachmentItem, index: number];
    /** Forwarded when an embedded ChatChoices option is selected. */
    choiceSelect: [option: ChatChoiceOption, value: ChatChoicesValue, id?: string];
    /** Forwarded when embedded ChatChoices submits. */
    choiceSubmit: [value: ChatChoicesValue, options: ChatChoiceOption[], id?: string];
    /** Forwarded when embedded ChatChoices cancels. */
    choiceCancel: [id?: string];
    /** Forwarded when embedded ChatChoices requests a custom answer. */
    choiceCustom: [id?: string];
};
/** Exposed API for ChatMessage, including copy and selection helpers. @keywords chat message expose api copy selection */
export interface ChatMessageExpose extends ConstrExpose<HTMLDivElement, object> {
    /** Programmatically copies message text to clipboard. @keywords copy clipboard */
    copy(): Promise<void>;
    /** Clears the active floating selection quote popover. @keywords clear selection quote */
    clearSelection(): void;
}
/** Slot definitions for ChatMessage content and UI customization. @keywords chat message slots */
export interface ChatMessageSlots {
    /** Primary message body content (e.g., Markdown, code blocks). */
    default?(props: ChatMessageSlotData): any;
    /** Custom avatar slot. */
    avatar?(props: ChatMessageSlotData): any;
    /** Custom metadata header slot. */
    meta?(props: ChatMessageSlotData): any;
    /** Content rendered before the message bubble (e.g., AI reasoning accordion). */
    before?(props: ChatMessageSlotData): any;
    /** Custom attachments rendering slot. */
    attachments?(props: ChatMessageSlotData): any;
    /** Content rendered after the message bubble (e.g., RAG citations). */
    after?(props: ChatMessageSlotData): any;
    /** Custom choices slot overriding embedded ChatChoices. */
    choices?(props: ChatMessageSlotData): any;
    /** Extra action buttons appended to the action bar. */
    actions?(props: ChatMessageSlotData): any;
    /** Custom footer area. */
    footer?(props: ChatMessageSlotData): any;
}
/** CSS class map for ChatMessage sub-elements. @keywords chat message classes styles */
export type ChatMessageClasses = {
    main: ConstrClass;
    avatar: string;
    container: string;
    meta: string;
    author: string;
    badge: string;
    time: string;
    before: string;
    bubble: string;
    quotes: string;
    attachments: string;
    attachment: string;
    content: string;
    typing: string;
    typingDot: string;
    after: string;
    choices: string;
    footer: string;
    actions: string;
    deliveryStatus: string;
    selectionAction: string;
    liveStatus: string;
};