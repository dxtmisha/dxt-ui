// md5:4b1323d22a57e4434687ba910c9fff93 true
import type { ConstrBind } from '@dxtmiga/functional';
type ChatComposerPropsToken = {
    disabled?: boolean;
    quoteInline?: boolean;
    streaming?: boolean;
    readonly?: boolean;
};
/** Basic properties of the ChatComposer component. @keywords chat composer props basic */
export type ChatComposerPropsBasic<Icon extends IconPropsBasic = IconPropsBasic, Button extends ButtonPropsBasic = ButtonPropsBasic, ChatQuote extends ChatQuotePropsBasic = ChatQuotePropsBasic, InputFileItem extends InputFileItemPropsBasic = InputFileItemPropsBasic, TextareaAutosize extends TextareaAutosizePropsBasic = TextareaAutosizePropsBasic> = ButtonPropsInclude<Button> & ChatQuotePropsInclude<ChatQuote> & InputFileItemPropsInclude<InputFileItem> & ModelProps<string> & TextAttachFilePropsInclude & TextChatInputPropsInclude & TextDeletePropsInclude & TextRetryPropsInclude & TextSendPropsInclude & TextStopPropsInclude & {
    /** Initial or controlled text value. */
    value?: string;
    /** Placeholder text inside the textarea. */
    placeholder?: string;
    /** Maximum character count allowed in the input. */
    maxlength?: number;
    /** Initial number of visible rows. */
    rows?: number;
    /** Active quotations attached to the upcoming message. */
    quotes?: ChatQuoteItem[];
    /** Maximum length of inline quote display text. */
    quoteMaxLength?: number;
    /** Active file attachments queued for sending. */
    attachments?: ChatAttachmentItem[];
    /** Whether the file attach button and file drop/paste are enabled. */
    attachable?: boolean;
    /** Accepted MIME types or extensions for the file input. */
    accept?: string;
    /** Allow selecting multiple files at once. */
    multiple?: boolean;
    /** Maximum total number of attachments allowed. */
    maxFiles?: number;
    /** Maximum single file size in bytes. */
    maxFileSize?: number;
    /** Submit message when pressing Enter without Shift. */
    submitOnEnter?: boolean;
    /** Allow submitting with attachments even when text is empty. */
    allowEmptyWithAttachments?: boolean;
    /** Automatically clear text input after submitting. */
    clearOnSubmit?: boolean;
    /** Remove last quote on Backspace when caret is at position 0. */
    removeQuoteOnBackspace?: boolean;
    /** Enable auto-growing height via TextareaAutosize. */
    autosize?: boolean;
    /** Icon for the attach files button. */
    iconAttach?: IconValue<Icon>;
    /** Icon for the send button. */
    iconSend?: IconValue<Icon>;
    /** Icon for the stop generation button. */
    iconStop?: IconValue<Icon>;
    /** Additional attributes passed to the textarea element. */
    inputAttrs?: ConstrBind;
    /** Additional attributes passed to TextareaAutosize. */
    textareaAttrs?: ConstrBind<TextareaAutosize>;
};
export type ChatComposerProps = ChatComposerPropsBasic & ChatComposerPropsToken;
/** Default values for ChatComposer properties. @keywords defaults chat composer */
export declare const defaultsChatComposer: {
    allowEmptyWithAttachments: boolean;
    attachable: boolean;
    autosize: boolean;
    clearOnSubmit: boolean;
    iconAttach: string;
    iconSend: string;
    iconStop: string;
    multiple: boolean;
    quoteMaxLength: number;
    removeQuoteOnBackspace: boolean;
    rows: number;
    submitOnEnter: boolean;
};