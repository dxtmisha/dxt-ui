// md5:256a4eb2aa870ee7eee9ae7675deb30a true
import { type CarouselItemPropsBasic } from '@dxtmisha/constructor/CarouselItem';

export declare const propsValues: {
  snap: string[];
};

type PropsToken = {
  selected?: boolean;
  snap?: 'start' | 'center' | 'end' | 'none';
};

/** Carousel item component properties. @keywords carousel, item, props */
export type CarouselItemProps = CarouselItemPropsBasic<ImageProps> & PropsToken;

/** Default property values. @keywords carousel, item, defaults */
export declare const defaults: Record<never, never>;