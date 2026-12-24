// md5:02176e831544cabe705815607d43204a true
import { type CarouselPaginationPropsBasic } from '@dxtmisha/constructor/CarouselPagination';
/** Available option values for pagination props. @keywords propsValues carousel pagination options */
export declare const propsValues: {
    type: string[];
    palette: string[];
};
type PropsToken = {
    type?: 'bullet' | 'dot' | 'line' | 'fraction' | 'progressbar';
    vertical?: boolean;
    dynamic?: boolean;
    palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black';
};
/** Carousel pagination properties. @keywords carousel pagination props */
export type CarouselPaginationProps = CarouselPaginationPropsBasic<CarouselPaginationItemProps> & PropsToken;
/** Default property values. @keywords defaults carousel pagination */
export declare const defaults: Record<never, never>;
export {};