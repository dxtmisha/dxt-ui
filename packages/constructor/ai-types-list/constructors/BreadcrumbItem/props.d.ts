// md5:c673f46b9336b0f5a6f73390c73927e7 true
type BreadcrumbItemPropsToken = {
    disabled?: boolean;
    readonly?: boolean;
    back?: boolean;
};
/** Base properties for BreadcrumbItem component. @keywords BreadcrumbItem props base */
export type BreadcrumbItemPropsBasic<Icon extends IconPropsBasic = IconPropsBasic> = LabelProps & IconLitePropsInclude<Icon> & EnabledProps & EventClickProps & SkeletonPropsInclude & {
    /** Left arrow icon. @keywords icon arrow left */
    iconArrowLeft?: string;
    /** Right arrow icon. @keywords icon arrow right */
    iconArrowRight?: string;
};
/** Incoming properties for BreadcrumbItem. @keywords BreadcrumbItem props incoming */
export type BreadcrumbItemProps = BreadcrumbItemPropsBasic & BreadcrumbItemPropsToken;
/** Default values for BreadcrumbItem properties. @keywords BreadcrumbItem defaults default */
export declare const defaultsBreadcrumbItem: BreadcrumbItemProps;