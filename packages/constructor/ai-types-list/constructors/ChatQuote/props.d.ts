// md5:da64569b74a9d5b7122061fb8a94c590 true
type ChatQuotePropsToken = {
    disabled?: boolean;
    inline?: boolean;
    clickable?: boolean;
};
/** Basic properties of the ChatQuote component. @keywords chat quote props basic */
export type ChatQuotePropsBasic<Icon extends IconPropsBasic = IconPropsBasic> = IconPropsInclude<Icon> & SkeletonPropsInclude & TextQuotePropsInclude & TextRemoveQuotePropsInclude & {
    /** Optional unique quote identifier. @keywords id identifier quote */
    id?: string;
    /** Optional source message identifier for jump navigation. @keywords messageId source message navigation */
    messageId?: string;
    /** Optional author name of the quoted message. @keywords author name quoted message */
    author?: string;
    /** Quoted text content. @keywords text content quote */
    text?: string;
    /** Maximum visible characters before ellipsis truncation. @keywords maxLength truncate ellipsis length */
    maxLength?: number;
    /** Whether the remove button is displayed. @keywords removable remove button */
    removable?: boolean;
    /** Quote marker icon. @keywords iconQuote quote icon marker */
    iconQuote?: IconValue<Icon>;
    /** Remove button icon. @keywords iconRemove remove icon button */
    iconRemove?: IconValue<Icon>;
};
/** Incoming properties for the ChatQuote component. @keywords chat quote props */
export type ChatQuoteProps = ChatQuotePropsBasic & ChatQuotePropsToken;
/** Default property values for the ChatQuote component. @keywords chat quote defaults default */
export declare const defaultsChatQuote: {
    iconQuote: string;
    iconRemove: string;
};
export {};