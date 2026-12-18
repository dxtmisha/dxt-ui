// md5:4a35f8c309a553531f999adeb4c25413 true
type CarouselPaginationPropsToken = {
    type?: 'bullet' | 'dot' | 'line' | 'fraction' | 'progressbar';
    vertical?: boolean;
    dynamic?: boolean;
};
/** Base props for CarouselPagination @keywords carousel, pagination, props */
export type CarouselPaginationPropsBasic<CarouselPaginationItem extends CarouselPaginationItemPropsBasic = CarouselPaginationItemPropsBasic> = ModelPropsSelected<number | string, number> & TextPaginationPropsInclude & TextSlidePropsInclude & ControlProps & CarouselPaginationItemPropsInclude<CarouselPaginationItem> & {
    /** Current active slide */
    selected?: number | string;
    /** Total item count */
    count?: number | string;
    /** Visible bullets count in dynamic mode */
    visible?: number | string;
    /** Hide pagination when only one slide exists */
    hideIfOne?: boolean;
    /** Container HTML tag */
    tag?: string;
    /** Fraction display template (e.g. '[active] / [total]') */
    template?: string;
};
/** Incoming props for CarouselPagination @keywords carousel, pagination, props */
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