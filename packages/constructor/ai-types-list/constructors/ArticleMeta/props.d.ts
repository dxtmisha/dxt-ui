// md5:5abd1de7228d94d79b9a87c0cffa59ea true
import type { NumberOrString, NumberOrStringOrDate } from '@dxtmisha/functional';
type ArticleMetaPropsToken = {};
/** Basic properties of the ArticleMeta component. @keywords ArticleMeta props basic author date readingTime views language */
export type ArticleMetaPropsBasic<FormattedDate extends FormattedDatePropsBasic = FormattedDatePropsBasic, Image extends ImagePropsBasic = ImagePropsBasic> = FormattedDatePropsInclude<FormattedDate> & ImagePropsInclude<Image> & SkeletonPropsInclude & TextReadingTimePropsInclude & TextViewsCountPropsInclude & {
    /** Author name. @keywords author name */
    author?: string;
    /** Address of the author page. @keywords author link href */
    authorHref?: string;
    /** Publication date. @keywords publication date */
    date?: NumberOrStringOrDate;
    /** Reading time in minutes. @keywords reading time minutes */
    readingTime?: NumberOrString;
    /** Number of views. @keywords views count */
    views?: NumberOrString;
    /** Language for formatting. @keywords language locale formatting */
    language?: string;
};
/** Type describing incoming properties. @keywords ArticleMeta props incoming */
export type ArticleMetaProps = ArticleMetaPropsBasic & ArticleMetaPropsToken;
/** Default values for ArticleMeta properties. @keywords ArticleMeta defaults */
export declare const defaultsArticleMeta: {};