// md5:c8375a7018c3b2839852db52e31c311d true
import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional';

/** Component configuration required for ChatComposer to function. @keywords chat composer components configuration */
export type ChatComposerComponents = ButtonComponentInclude & ChatQuoteComponentInclude & InputFileItemComponentInclude & {
    /** TextareaAutosize component configuration. */
    textareaAutosize?: object;
};

/** Events emitted by ChatComposer. @keywords chat composer events emits */
export type ChatComposerEmits = ModelEmits<string> & {
    /** Text input value changed. @keywords input change text */
    input: [value: string, event: Event];
    /** Message submitted. @keywords submit send message */
    submit: [data: ChatComposerSubmitData];
    /** Stop active AI generation. @keywords stop cancel generation */
    stop: [];
    /** Valid files attached via picker, drop, or paste. @keywords attach files */
    attach: [files: File[]];
    /** Files rejected by size or count constraints. @keywords attach reject files error */
    attachReject: [files: File[], reason: ChatAttachmentRejectReason];
    /** Attachment removed. @keywords remove attachment */
    removeAttachment: [item: ChatAttachmentItem, index: number];
    /** Failed attachment retry requested. @keywords retry attachment */
    retryAttachment: [item: ChatAttachmentItem, index: number];
    /** Quote removed. @keywords remove quote */
    removeQuote: [item: ChatQuoteItem, index: number];
    /** Quote clicked in composer. @keywords quote click */
    quoteClick: [item: ChatQuoteItem];
    /** Textarea focused. @keywords focus */
    focus: [event: FocusEvent];
    /** Textarea blurred. @keywords blur */
    blur: [event: FocusEvent];
};

/** Exposed methods of ChatComposer. @keywords chat composer expose api */
export interface ChatComposerExpose extends ConstrExpose<HTMLDivElement, object> {
    /** Moves keyboard focus into the text input. */
    focus(): void;
    /** Removes focus from the text input. */
    blur(): void;
    /** Clears the current input text. */
    clear(): void;
    /** Opens the native file selection dialog. */
    openFilePicker(): void;
    /** Submits the current message if valid. */
    submit(): void;
    /** Returns current text value. */
    getValue(): string;
    /** Returns ordered segments of text and inline quotes. */
    getSegments(): ChatComposerSegment[];
}

/** Slots available in ChatComposer. @keywords chat composer slots */
export interface ChatComposerSlots {
    /** Optional top header area inside the composer. */
    header?(props: ChatComposerSlotData): any;
    /** Custom attachments rendering slot. */
    attachments?(props: ChatComposerSlotData): any;
    /** Custom quotes rendering slot. */
    quotes?(props: ChatComposerSlotData): any;
    /** Start toolbar controls (e.g., model picker, extra menus). */
    toolbarStart?(props: ChatComposerSlotData): any;
    /** End toolbar controls before the submit button. */
    toolbarEnd?(props: ChatComposerSlotData): any;
    /** Optional bottom footer area inside the composer. */
    footer?(props: ChatComposerSlotData): any;
}

/** CSS class map for ChatComposer subclasses. @keywords chat composer classes */
export type ChatComposerClasses = {
    /** Root element classes. */
    main: ConstrClass;
    header: string;
    attachments: string;
    attachment: string;
    quotes: string;
    editor: string;
    input: string;
    toolbar: string;
    toolbarStart: string;
    toolbarEnd: string;
    attachButton: string;
    submitButton: string;
    footer: string;
    fileInput: string;
};