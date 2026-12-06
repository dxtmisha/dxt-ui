// md5:9b046ac6af4458c019033ff1ab54d1de true
import { type CarouselPaginationPropsBasic } from '@dxtmisha/constructor/CarouselPagination';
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
/** Carousel pagination properties contract. @keywords carousel, pagination, props */
export type CarouselPaginationProps = CarouselPaginationPropsBasic<CarouselPaginationItemProps> & PropsToken;
/** Default property values for carousel pagination. @keywords defaults, carousel, pagination */
export declare const defaults: object;