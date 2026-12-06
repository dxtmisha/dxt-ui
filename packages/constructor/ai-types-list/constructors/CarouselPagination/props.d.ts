// md5:745501eb4528c67d10c1bd2a85e66612 true
type CarouselPaginationPropsToken = {
    type?: 'bullet' | 'dot' | 'line' | 'fraction' | 'progressbar';
    vertical?: boolean;
    dynamic?: boolean;
};

/** Basic incoming properties for CarouselPagination @keywords carousel, pagination, props */
export type CarouselPaginationPropsBasic<CarouselPaginationItem extends CarouselPaginationItemPropsBasic = CarouselPaginationItemPropsBasic> = ModelPropsSelected<number | string> & TextPaginationPropsInclude & TextSlidePropsInclude & ControlProps & CarouselPaginationItemPropsInclude<CarouselPaginationItem> & {
    /** Current active slide */
    selected?: number | string;
    /** Total item count */
    count?: number | string;
    /** Number of visible bullets in dynamic mode */
    visible?: number | string;
    /** Whether to hide pagination if only one slide exists */
    hideIfOne?: boolean;
    /** HTML tag for the container */
    tag?: string;
    /** Template for formatting fraction display (e.g. '[active] / [total]') */
    template?: string;
};

/** CarouselPagination component props @keywords carousel, pagination, props */
export type CarouselPaginationProps = CarouselPaginationPropsBasic & CarouselPaginationPropsToken;

/** Default property values for CarouselPagination @keywords carousel, pagination, defaults */
export declare const defaultsCarouselPagination: {
    type: string;
    tag: string;
    count: number;
    visible: number;
    hideIfOne: boolean;
    template: string;
    control: boolean;
};