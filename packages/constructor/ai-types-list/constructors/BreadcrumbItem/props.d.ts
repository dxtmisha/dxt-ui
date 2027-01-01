// md5:ab0b48908989940e0cd40fc44631b20c true
type BreadcrumbItemPropsToken = {
    disabled?: boolean;
    readonly?: boolean;
    back?: boolean;
};
/** Base properties for BreadcrumbItem component. @keywords breadcrumb item props basic icon arrow left right label enabled click skeleton */
export type BreadcrumbItemPropsBasic<Icon extends IconPropsBasic = IconPropsBasic> = LabelProps & IconLitePropsInclude<Icon> & EnabledProps & EventClickProps & SchemaPropsInclude & SkeletonPropsInclude & {
    /** Left arrow icon. @keywords icon arrow left */
    iconArrowLeft?: string;
    /** Right arrow icon. @keywords icon arrow right */
    iconArrowRight?: string;
};
export type BreadcrumbItemProps = BreadcrumbItemPropsBasic & BreadcrumbItemPropsToken;
/** Default values for BreadcrumbItem properties. @keywords breadcrumb item defaults */
export declare const defaultsBreadcrumbItem: BreadcrumbItemProps;