// md5:677950a2722d24567d8e433d5fba5724 true
import { type ArticleCardPropsBasic } from '@dxtmisha/constructor/ArticleCard';
/** Empty prop values map for ArticleCard. @keywords article card props values */
export declare const propsValues: {};
type PropsToken = {
    horizontal?: boolean;
    featured?: boolean;
    stretched?: boolean;
};
/** ArticleCard props with horizontal, featured, and stretched modifiers. @keywords article card props horizontal featured stretched */
export type ArticleCardProps = ArticleCardPropsBasic<ActionsProps, ArticleMetaProps, CardMediaProps> & PropsToken;
/** Default prop values for ArticleCard. @keywords article card defaults */
export declare const defaults: Record<never, never>;