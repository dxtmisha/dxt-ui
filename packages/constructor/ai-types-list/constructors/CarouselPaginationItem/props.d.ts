// md5:919bf177cd0428f6e7a910d66c636948 true
type CarouselPaginationItemPropsToken = {
    type?: 'bullet' | 'dot' | 'line';
    vertical?: boolean;
    selected?: boolean;
    readonly?: boolean;
    disabled?: boolean;
    scale?: 'none' | 'xs' | 'sm' | 'md';
};
export type CarouselPaginationItemPropsBasic = AriaLabelPropsInclude & EnabledProps & EventClickProps & TextSlidePropsInclude;
export type CarouselPaginationItemProps = CarouselPaginationItemPropsBasic & CarouselPaginationItemPropsToken;
/** Default values for CarouselPaginationItem properties. @keywords CarouselPaginationItem defaults default properties token */
export declare const defaultsCarouselPaginationItem: CarouselPaginationItemProps;