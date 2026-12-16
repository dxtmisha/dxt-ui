// md5:86881eaa6d05c5a6ca5b4b0d60b486be true
type CarouselItemPropsToken = {
    selected?: boolean;
    snap?: 'start' | 'center' | 'end' | 'none';
};
/** Base incoming properties for carousel item @keywords carousel, item, props */
export type CarouselItemPropsBasic<Image extends ImagePropsBasic = ImagePropsBasic> = ImagePropsInclude<Image> & EventClickProps & SkeletonPropsInclude & AriaLabelPropsInclude & AriaRolePropsInclude & {
    /** Current slide number or identifier for accessibility */
    slide?: number | string;
    /** Total slides count for accessibility */
    total?: number | string;
    /** Hides unselected slides from assistive technology and disables interaction */
    hideUnselected?: boolean;
    /** Enables standard click and keyboard listeners */
    click?: boolean;
    /** Container HTML tag */
    tag?: string;
};
export type CarouselItemProps = CarouselItemPropsBasic & CarouselItemPropsToken;
/** Default carousel item properties @keywords carousel, item, defaults */
export declare const defaultsCarouselItem: {
    snap: string;
};