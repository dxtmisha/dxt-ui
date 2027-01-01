// md5:253401d48e49aae8357769503075567b true
import type { ConstrBind } from '@dxtmisha/functional';
type CarouselPropsToken = {
    vertical?: boolean;
    bleed?: boolean;
    snap?: 'mandatory' | 'proximity' | 'none';
    snapAlign?: 'start' | 'center' | 'end' | 'none';
    snapStop?: 'normal' | 'always';
    arrowsPosition?: 'inside' | 'outside' | 'bottom' | 'top';
    paginationPosition?: 'inside' | 'outside' | 'top';
    align?: 'stretch' | 'start' | 'center' | 'end';
};
/** Basic properties of the Carousel component. @keywords carousel props */
export type CarouselPropsBasic<Button extends ButtonPropsBasic = ButtonPropsBasic, CarouselItem extends CarouselItemPropsBasic = CarouselItemPropsBasic, CarouselPagination extends CarouselPaginationPropsBasic = CarouselPaginationPropsBasic, Icon extends IconPropsBasic = IconPropsBasic> = ModelPropsSelected<number | string, number> & TextCarouselPropsInclude & TextPreviousPropsInclude & TextNextPropsInclude & TextPausePropsInclude & TextPlayPropsInclude & TextPaginationPropsInclude & TextSlidePropsInclude & AriaLabelPropsInclude & ControlProps & CarouselItemPropsInclude<CarouselItem> & CarouselPaginationPropsInclude<CarouselPagination> & {
    /** Current 1-based selected slide index. */
    selected?: number | string;
    /** Slide items rendered via CarouselItem. */
    list?: readonly CarouselItemListItem[];
    /** Wraps navigation and autoplay around start and end edges. */
    loop?: boolean;
    /** Enables autoplay; positive number sets interval in milliseconds. */
    autoplay?: boolean | number;
    /** Default autoplay interval in milliseconds when autoplay is true. */
    autoplayDelay?: number;
    /** Autoplay movement direction. */
    autoplayDirection?: CarouselAutoplayDirection;
    /** Starts autoplay only while pointer hovers the carousel. */
    autoplayOnHover?: boolean;
    /** Pauses autoplay while pointer hovers the carousel. */
    pauseOnHover?: boolean;
    /** Pauses autoplay while focus is inside the carousel. */
    pauseOnFocus?: boolean;
    /** Permanently pauses autoplay after manual navigation or scroll. */
    pauseOnInteraction?: boolean;
    /** Shows previous and next navigation arrow controls. */
    showArrows?: boolean;
    /** Hides disabled arrow controls instead of keeping them disabled. */
    hideDisabledArrows?: boolean;
    /** Hides navigation arrows when all slides fit the viewport. */
    hideArrowsIfFit?: boolean;
    /** Shows carousel pagination indicators. */
    showPagination?: boolean;
    /** Shows play/pause button when autoplay is enabled. */
    showAutoplayControl?: boolean;
    /** Enables desktop mouse drag-to-scroll. */
    drag?: boolean;
    /** Converts vertical wheel scrolling into horizontal when snap is non-mandatory. */
    wheel?: boolean;
    /** Enables smooth scrolling behavior. */
    smooth?: boolean;
    /** Forwarded to CarouselItem to hide off-screen slides from assistive tech in single-slide mode. */
    hideUnselected?: boolean;
    /** HTML tag for the root container. */
    tag?: string;
    /** Icon for the horizontal previous arrow button. */
    iconArrowLeft?: IconValue<Icon>;
    /** Icon for the horizontal next arrow button. */
    iconArrowRight?: IconValue<Icon>;
    /** Icon for the vertical previous arrow button. */
    iconArrowUp?: IconValue<Icon>;
    /** Icon for the vertical next arrow button. */
    iconArrowDown?: IconValue<Icon>;
    /** Icon for the autoplay play button. */
    iconPlay?: IconValue<Icon>;
    /** Icon for the autoplay pause button. */
    iconPause?: IconValue<Icon>;
    /** Extra attributes passed to the previous arrow Button. */
    buttonPreviousAttrs?: ConstrBind<Button>;
    /** Extra attributes passed to the next arrow Button. */
    buttonNextAttrs?: ConstrBind<Button>;
    /** Extra attributes passed to the autoplay toggle Button. */
    buttonAutoplayAttrs?: ConstrBind<Button>;
};
export type CarouselProps = CarouselPropsBasic & CarouselPropsToken;
/** Default property values for the Carousel component. @keywords carousel defaults */
export declare const defaultsCarousel: {
    snap: string;
    snapAlign: string;
    snapStop: string;
    arrowsPosition: string;
    paginationPosition: string;
    align: string;
    selected: number;
    tag: string;
    autoplayDelay: number;
    autoplayDirection: string;
    pauseOnHover: boolean;
    pauseOnFocus: boolean;
    showArrows: boolean;
    hideArrowsIfFit: boolean;
    showPagination: boolean;
    showAutoplayControl: boolean;
    smooth: boolean;
    control: boolean;
};
export {};