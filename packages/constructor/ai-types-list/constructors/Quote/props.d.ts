// md5:56b3810927b8814890f3f6be621a9e15 true
type QuotePropsToken = {};
/** Basic properties of the Quote component. @keywords quote props basic */
export type QuotePropsBasic<Image extends ImagePropsBasic = ImagePropsBasic> = ImagePropsInclude<Image> & SkeletonPropsInclude & {
    /** Text of the quote. @keywords text quote */
    text?: string;
    /** Author of the quote. @keywords author quote */
    author?: string;
    /** Position or role of the author. @keywords role author */
    role?: string;
    /** Address of the quoted material. @keywords cite address quote */
    cite?: string;
};
/** Incoming properties for Quote. @keywords quote props */
export type QuoteProps = QuotePropsBasic & QuotePropsToken;
/** Default property values for Quote. @keywords quote defaults */
export declare const defaultsQuote: {};