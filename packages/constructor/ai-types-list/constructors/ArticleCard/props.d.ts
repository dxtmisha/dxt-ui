// md5:2dd2a7968117368691124c7c0921de30 true
type ArticleCardPropsToken = {
    horizontal?: boolean;
    featured?: boolean;
    stretched?: boolean;
};
/** Base properties for ArticleCard, combining actions, article meta, card media, schema, description, click event, label, and skeleton props. @keywords ArticleCard props basic */
export type ArticleCardPropsBasic<Actions extends ActionsPropsBasic = ActionsPropsBasic, ArticleMeta extends ArticleMetaPropsBasic = ArticleMetaPropsBasic, CardMedia extends CardMediaPropsBasic = CardMediaPropsBasic> = ActionsPropsInclude<Actions> & ArticleMetaPropsInclude<ArticleMeta> & CardMediaPropsInclude<CardMedia> & SchemaPropsInclude & DescriptionProps & EventClickProps & LabelProps & SkeletonPropsInclude & {
    /** Category above the title. @keywords ArticleCard rubric category */
    rubric?: string;
    /** HTML tag of the root element. @keywords ArticleCard tag html */
    tag?: string;
    /** HTML tag of the title. @keywords ArticleCard titleTag html */
    titleTag?: string;
};
export type ArticleCardProps = ArticleCardPropsBasic & ArticleCardPropsToken;
/** Default property values for ArticleCard. @keywords ArticleCard defaults */
export declare const defaultsArticleCard: {
    tag: string;
    titleTag: string;
};