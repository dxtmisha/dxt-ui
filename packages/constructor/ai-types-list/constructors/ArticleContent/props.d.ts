// md5:2c2e1c6f44aee5460bab26816bed6291 true
type ArticleContentPropsToken = {};
export type ArticleContentPropsBasic = SkeletonPropsInclude & {
    /** Raw HTML of the article, e.g. from a CMS. @keywords article html content markup body */
    html?: string;
    /** Strips scripts, event handlers and dangerous URLs from html. @keywords sanitize xss security filter clean */
    sanitizeHtml?: boolean;
    /** Custom sanitizer replacing the built-in one, e.g. DOMPurify. @keywords sanitizer custom dompurify html filter */
    sanitizer?: (html: string) => string;
    /** HTML tag of the root element. @keywords tag root element html */
    tag?: string;
};
export type ArticleContentProps = ArticleContentPropsBasic & ArticleContentPropsToken;
/** Default values for ArticleContent properties. @keywords article content defaults props */
export declare const defaultsArticleContent: {
    sanitizeHtml: boolean;
    tag: string;
};
export {};