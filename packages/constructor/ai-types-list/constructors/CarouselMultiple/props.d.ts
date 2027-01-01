// md5:4ad29615a8811796d80027e13ce36a07 true
/** Design token properties for CarouselMultiple @keywords carousel multiple tokens props */
type CarouselMultiplePropsToken = {
    vertical?: boolean;
    bleed?: boolean;
    snap?: 'mandatory' | 'proximity' | 'none';
    snapAlign?: 'start' | 'center' | 'end' | 'none';
    snapStop?: 'normal' | 'always';
    arrowsPosition?: 'inside' | 'outside' | 'bottom' | 'top';
    paginationPosition?: 'inside' | 'outside' | 'top';
    align?: 'stretch' | 'start' | 'center' | 'end';
    itemAuto?: boolean;
};
/** Basic properties of the CarouselMultiple component @keywords carousel multiple props basic columns */
export type CarouselMultiplePropsBasic<Button extends ButtonPropsBasic = ButtonPropsBasic, CarouselItem extends CarouselItemPropsBasic = CarouselItemPropsBasic, CarouselPagination extends CarouselPaginationPropsBasic = CarouselPaginationPropsBasic, Icon extends IconPropsBasic = IconPropsBasic> = CarouselPropsBasic<Button, CarouselItem, CarouselPagination, Icon> & {
    /** Number of simultaneously visible slides @keywords columns count visible slides */
    columns?: number | string;
    /** Target minimum slide size (px or CSS length) used to compute columns dynamically @keywords item width size responsive columns */
    itemWidth?: number | string;
    /** Override of the gap between slides (number as px or CSS length) @keywords gap spacing margin */
    gap?: number | string;
    /** Slightly shrinks visible slides to peek the next one when slides exceed the visible count @keywords peek next slide shrink preview */
    peek?: boolean | number | string;
    /** Navigation step mode or count per click (auto-capped number, 'page', or 'overlap') @keywords step navigation scroll page overlap */
    step?: CarouselMultipleStep;
    /** Sizes slides naturally by their content width/height @keywords item auto natural size content */
    itemAuto?: boolean;
};
/** Incoming properties of the CarouselMultiple component @keywords carousel multiple props incoming */
export type CarouselMultipleProps = CarouselMultiplePropsBasic & CarouselMultiplePropsToken;
/** Default values for CarouselMultiple properties @keywords carousel multiple defaults settings */
export declare const defaultsCarouselMultiple: {
    snap: string;
    snapAlign: string;
    snapStop: string;
    arrowsPosition: string;
    paginationPosition: string;
    align: string;
    step: number;
    hideUnselected: boolean;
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