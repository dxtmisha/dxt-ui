// md5:172df663a2d0e4e3d22aed7b4cc36077 true
type CarouselItemPropsToken = {
    selected?: boolean;
    snap?: 'start' | 'center' | 'end' | 'none';
};
/** Base properties for carousel item component. @keywords carousel, item, slide, props */
export type CarouselItemPropsBasic<Image extends ImagePropsBasic = ImagePropsBasic> = ImagePropsInclude<Image> & EventClickProps & SkeletonPropsInclude & AriaLabelPropsInclude & AriaRolePropsInclude & {
    /** Current slide number or identifier for accessibility. */
    slide?: number | string;
    /** Total slide count for accessibility. */
    total?: number | string;
    /** HTML tag for the container. */
    tag?: string;
};
/** Properties for carousel item component. @keywords carousel, item, props */
export type CarouselItemProps = CarouselItemPropsBasic & CarouselItemPropsToken;
/** Default property values for carousel item. @keywords carousel, item, defaults */
export declare const defaultsCarouselItem: {
    snap: string;
    role: string;
};