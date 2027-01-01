// md5:810ba461b157e007ad7d1eb3fc3abeda true
import type { ConstrBind } from '@dxtmisha/functional';

/** Single quoted message or text excerpt. @keywords chat quote message excerpt */
export interface ChatQuoteItem {
    /** Unique quote identifier. */
    id?: string;
    /** Quoted text. */
    text: string;
    /** Author of quoted message. */
    author?: string;
    /** Source message ID for navigation. */
    messageId?: string;
    /** Custom icon for mention or file chip. */
    icon?: string;
}

/** Scoped data passed to ChatQuote slots. @keywords chat quote slot */
export interface ChatQuoteSlotData {
    /** Normalized quote item. */
    item: ChatQuoteItem;
    /** Displayed, possibly truncated text. */
    displayText: string;
    /** Whether compact inline mode is active. */
    inline: boolean;
}

/** Dependency registration for parent components embedding ChatQuote. @keywords chat quote include */
export type ChatQuoteComponentInclude = {
    /** ChatQuote component configuration. */
    chatQuote?: object;
};

/** Props for embedding ChatQuote attributes in another component. @keywords chat quote props include */
export type ChatQuotePropsInclude<Quote extends ChatQuotePropsBasic = ChatQuotePropsBasic> = {
    /** Bound attributes passed directly to ChatQuote. */
    chatQuoteAttrs?: ConstrBind<Quote>;
};