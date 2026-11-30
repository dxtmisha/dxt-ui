// md5:606c2f62ad2e973a125dbffd9a96cb46 true
export type BreadcrumbsPropsToken = {};
/** Base properties for Breadcrumbs component. @keywords breadcrumbs, props, basic */
export type BreadcrumbsPropsBasic<BreadcrumbItem extends BreadcrumbItemProps = BreadcrumbItemProps> = TextBreadcrumbPropsInclude & SkeletonPropsInclude & BreadcrumbItemPropsInclude<BreadcrumbItem>;
/** Breadcrumbs component properties. @keywords breadcrumbs, props */
export type BreadcrumbsProps = BreadcrumbsPropsBasic & BreadcrumbsPropsToken;
/** Default properties for Breadcrumbs component. @keywords breadcrumbs, defaults */
export declare const defaultsBreadcrumbs: BreadcrumbsProps;