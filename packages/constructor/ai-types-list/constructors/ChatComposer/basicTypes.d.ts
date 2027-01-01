// md5:0a2c8c4fbd947115ecc91383e6942e9a true
import type { ConstrBind } from '@dxtmisha/functional';
export type ChatAttachmentStatus = 'idle' | 'uploading' | 'uploaded' | 'error';
export type ChatAttachmentRejectReason = 'size' | 'count';
/** Attached file or image descriptor used by ChatComposer and ChatMessage. @keywords attachment file image upload progress */
export interface ChatAttachmentItem {
  id: string;
  name: string;
  size?: number;
  type?: string;
  url?: string;
  file?: File;
  status?: ChatAttachmentStatus;
  /** Upload progress percentage (0-100). */
  progress?: number;
  /** Error description when upload fails. */
  error?: string;
}
/** Ordered segment of a composed message: plain text or inline quote/mention token. @keywords segment text quote mention token */
export type ChatComposerSegment = {
  type: 'text';
  text: string;
} | {
  type: 'quote';
  quote: ChatQuoteItem;
};
/** Payload emitted on message submit from ChatComposer. @keywords submit payload message composer */
export interface ChatComposerSubmitData {
  text: string;
  quotes: ChatQuoteItem[];
  attachments: ChatAttachmentItem[];
  /** Ordered text and inline quote segments. */
  segments: ChatComposerSegment[];
}
/** Scoped data exposed to ChatComposer slots. @keywords slot scope composer state */
export interface ChatComposerSlotData {
  value: string;
  quotes: ChatQuoteItem[];
  attachments: ChatAttachmentItem[];
  /** Whether the composer can submit right now. */
  canSubmit: boolean;
  /** Whether AI response streaming is in progress. */
  streaming: boolean;
  /** Whether drag-and-drop hover is active. */
  dragging: boolean;
  disabled: boolean;
  /** Opens the file picker dialog. */
  openFilePicker: () => void;
  /** Submits the current message. */
  submit: () => void;
  /** Stops the active generation. */
  stop: () => void;
}
/** Dependency registration type for parents embedding ChatComposer. @keywords dependency include registration component */
export type ChatComposerComponentInclude = {
  chatComposer?: object;
};
/** Props for embedding ChatComposer attributes inside another component. @keywords props include attributes embedding */
export type ChatComposerPropsInclude<Composer extends ChatComposerPropsBasic = ChatComposerPropsBasic> = {
  chatComposerAttrs?: ConstrBind<Composer>;
};