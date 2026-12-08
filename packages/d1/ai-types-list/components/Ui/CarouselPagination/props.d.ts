// md5:028cf1d208c4cd497f9e030d19d078bb true
import { type CarouselPaginationPropsBasic } from '@dxtmisha/constructor/CarouselPagination';

/** Allowed property values for carousel pagination. @keywords carousel, pagination, values */
export declare const propsValues: {
    type: string[];
    palette: string[];
};

type PropsToken = {
    type?: 'bullet' | 'dot' | 'line' | 'fraction' | 'progressbar';
    vertical?: boolean;
    dynamic?: boolean;
    palette?: 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black' | 'white';
};

/** Carousel pagination component properties. @keywords carousel, pagination, props */
export type CarouselPaginationProps = CarouselPaginationPropsBasic<CarouselPaginationItemProps> & PropsToken;

/** Default property values. @keywords defaults */
export declare const defaults: Record<never, never>;