// md5:9205a602ea767b39e193d1769848d3b5 true
import type { ConstrBind, NumberOrString, NumberOrStringOrDate } from '@dxtmisha/functional';
/** Data passed to the ArticleMeta slots. @keywords ArticleMeta slot data author date readingTime views */
export type ArticleMetaSlotData = {
    /** Author name. */
    author?: string;
    /** Publication date. */
    date?: NumberOrStringOrDate;
    /** Reading time in minutes. */
    readingTime?: NumberOrString;
    /** Number of views. */
    views?: NumberOrString;
};
/** Component map for including the ArticleMeta component. @keywords ArticleMeta component include map */
export type ArticleMetaComponentInclude = {
    /** ArticleMeta component configuration. */
    articleMeta?: object;
};
/** Props used to include and configure the ArticleMeta component. @keywords ArticleMeta props include author date readingTime views attrs */
export type ArticleMetaPropsInclude<ArticleMeta extends ArticleMetaPropsBasic = ArticleMetaPropsBasic> = {
    /** Author name. */
    author?: string;
    /** Publication date. */
    date?: NumberOrStringOrDate;
    /** Reading time in minutes. */
    readingTime?: NumberOrString;
    /** Number of views. */
    views?: NumberOrString;
    /** Additional attributes for ArticleMeta. */
    articleMetaAttrs?: ConstrBind<ArticleMeta>;
};