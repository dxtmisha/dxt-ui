// md5:0a33bfc3f0517fd82115842e49a5552d true
type BreadcrumbsPropsToken = {};
export type BreadcrumbsPropsBasic<BreadcrumbItem extends BreadcrumbItemProps = BreadcrumbItemProps> = TextBreadcrumbPropsInclude & SchemaPropsInclude & SkeletonPropsInclude & BreadcrumbItemPropsInclude<BreadcrumbItem>;
export type BreadcrumbsProps = BreadcrumbsPropsBasic & BreadcrumbsPropsToken;
/** Default property values. @keywords breadcrumbs defaults props */
export declare const defaultsBreadcrumbs: BreadcrumbsProps;
export {};