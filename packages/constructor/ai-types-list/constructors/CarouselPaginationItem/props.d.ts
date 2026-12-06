// md5:0919f3931dadc3fce4cf37fb1328a31e true
export type CarouselPaginationItemPropsToken = {
  type?: 'bullet' | 'dot' | 'line';
  vertical?: boolean;
  selected?: boolean;
  readonly?: boolean;
  disabled?: boolean;
  scale?: 'none' | 'xs' | 'sm' | 'md';
};
export type CarouselPaginationItemPropsBasic = AriaLabelPropsInclude & EnabledProps & EventClickProps & TextSlidePropsInclude;
export type CarouselPaginationItemProps = CarouselPaginationItemPropsBasic & CarouselPaginationItemPropsToken;
/** Default properties for the CarouselPaginationItem component. @keywords carousel, pagination, item, defaults */
export declare const defaultsCarouselPaginationItem: CarouselPaginationItemProps;