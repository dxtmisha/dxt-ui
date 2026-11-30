// md5:99141635983ccc69032ea38c57a528b5 true
export type BreadcrumbItemPropsToken = {
    disabled?: boolean;
    readonly?: boolean;
    back?: boolean;
};
/** Base properties for BreadcrumbItem component. @keywords breadcrumb, item, navigation */
export type BreadcrumbItemPropsBasic<Icon extends IconPropsBasic = IconPropsBasic> = LabelProps & IconLitePropsInclude<Icon> & EnabledProps & EventClickProps & SkeletonPropsInclude & {
    /** Left arrow icon. */
    iconArrowLeft?: string;
    /** Right arrow icon. */
    iconArrowRight?: string;
};
/** Properties for BreadcrumbItem component. @keywords breadcrumb, item, props */
export type BreadcrumbItemProps = BreadcrumbItemPropsBasic & BreadcrumbItemPropsToken;
/** Default values for BreadcrumbItem properties. @keywords defaults, breadcrumb */
export declare const defaultsBreadcrumbItem: BreadcrumbItemProps;