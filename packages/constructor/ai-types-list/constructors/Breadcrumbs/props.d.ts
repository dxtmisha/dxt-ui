// md5:96fac516278986f8abbae9756d767b3a true
type BreadcrumbsPropsToken = {};
/** Base properties for Breadcrumbs component. @keywords breadcrumbs base props */
export type BreadcrumbsPropsBasic<BreadcrumbItem extends BreadcrumbItemProps = BreadcrumbItemProps> = TextBreadcrumbPropsInclude & SkeletonPropsInclude & BreadcrumbItemPropsInclude<BreadcrumbItem>;
/** Incoming properties for Breadcrumbs component. @keywords breadcrumbs props */
export type BreadcrumbsProps = BreadcrumbsPropsBasic & BreadcrumbsPropsToken;
/** Default property values for Breadcrumbs component. @keywords breadcrumbs defaults */
export declare const defaultsBreadcrumbs: BreadcrumbsProps;