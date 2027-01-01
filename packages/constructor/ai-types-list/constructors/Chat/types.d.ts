// md5:5436906cfcdf9d170ffce2c76ab19368 true
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';
/** Component includes required by Chat. @keywords chat components includes badge button composer message scrollbar */
export type ChatComponents = BadgeComponentInclude & ButtonComponentInclude & ChatComposerComponentInclude & ChatMessageComponentInclude & ScrollbarComponentInclude;
/** Events emitted by Chat. @keywords chat events emits attach submit quote choice */
export type ChatEmits = {
    /** Emitted when files are dropped onto the chat container or attached via the embedded composer. */
    attach: [files: File[]];
    /** Emitted when the embedded composer rejects files. */
    attachReject: [files: File[], reason: ChatAttachmentRejectReason];
    /** Emitted when the embedded composer submits a message. */
    submit: [data: ChatComposerSubmitData];
    /** Emitted when the embedded composer requests stopping generation. */
    stop: [];
    /** Emitted when a starter suggestion is clicked in the empty state. */
    suggestionSelect: [option: ChatChoiceOption];
    /** Emitted when the scroll-to-bottom button is activated. */
    scrollBottom: [];
    /** Forwarded from declarative ChatMessage items. */
    quote: [item: ChatQuoteItem];
    /** Forwarded when clicking a quote in declarative ChatMessage items. */
    quoteClick: [item: ChatQuoteItem];
    /** Forwarded when copying a message. */
    copy: [value: string, id?: string];
    /** Forwarded when regenerating a message. */
    regenerate: [id?: string];
    /** Forwarded when toggling feedback on a message. */
    feedback: [value: ChatMessageFeedback, id?: string];
    /** Forwarded when editing a message. */
    edit: [id?: string];
    /** Forwarded when retrying a failed message. */
    retry: [id?: string];
    /** Forwarded when clicking a message attachment. */
    attachmentClick: [item: ChatAttachmentItem, index: number];
    /** Forwarded when selecting a choice option. */
    choiceSelect: [option: ChatChoiceOption, value: ChatChoicesValue, id?: string];
    /** Forwarded when submitting choices. */
    choiceSubmit: [value: ChatChoicesValue, options: ChatChoiceOption[], id?: string];
    /** Forwarded when cancelling choices. */
    choiceCancel: [id?: string];
    /** Forwarded when requesting a custom reply in choices. */
    choiceCustom: [id?: string];
};
/** Public methods exposed by Chat. @keywords chat expose methods scroll focus */
export interface ChatExpose extends ConstrExpose<HTMLDivElement, object> {
    /** Scrolls the message list to the bottom. @keywords scroll bottom */
    scrollToBottom(behavior?: ScrollBehavior): void;
    /** Scrolls to a specific message by ID and briefly highlights it. @keywords scroll message highlight */
    scrollToMessage(messageId: string): void;
    /** Returns whether the scroll position is currently at the bottom. @keywords scroll bottom check */
    isAtBottom(): boolean;
    /** Focuses the embedded composer input if rendered. @keywords focus composer */
    focusComposer(): void;
}
/** Available slots for the Chat component. @keywords chat slots default message header empty footer */
export interface ChatSlots {
    /** Message list content (overrides declarative messages rendering). */
    default?(props: ChatSlotData): any;
    /** Per-item message renderer when using declarative messages. */
    message?(props: { message: ChatMessageItem; index: number; grouped: boolean; highlighted: boolean }): any;
    /** Top header bar slot. */
    header?(props: ChatSlotData): any;
    /** Custom empty state slot. */
    empty?(props: ChatSlotData): any;
    /** Custom status bar slot (e.g., typing indicator). */
    statusBar?(props: ChatSlotData): any;
    /** Custom drop overlay content. */
    dropOverlay?(props: ChatSlotData): any;
    /** Footer slot (typically containing ChatComposer). */
    footer?(props: ChatSlotData): any;
}
/** CSS class names for each part of the Chat component. @keywords chat classes styles */
export type ChatClasses = {
    main: ConstrClass;
    header: string;
    body: string;
    messages: string;
    empty: string;
    emptyTitle: string;
    emptyDescription: string;
    suggestions: string;
    statusBar: string;
    scrollBottom: string;
    dropOverlay: string;
    dropLabel: string;
    footer: string;
};