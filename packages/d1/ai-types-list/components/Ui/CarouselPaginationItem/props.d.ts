// md5:c87a9b4a42ac82da0bc4ec928c5b0c4a true
import { type CarouselPaginationItemPropsBasic } from '@dxtmisha/constructor/CarouselPaginationItem';
/** Allowed property values for carousel pagination item. @keywords carousel, pagination, values */
export declare const propsValues: {
    type: string[];
    scale: string[];
    palette: string[];
};
type PropsToken = {
    type?: 'bullet' | 'dot' | 'line';
    vertical?: boolean;
    selected?: boolean;
    readonly?: boolean;
    disabled?: boolean;
    scale?: 'none' | 'xs' | 'sm' | 'md';
    palette?: 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black' | 'white';
};
/** Carousel pagination item properties. @keywords carousel, pagination, item, props */
export type CarouselPaginationItemProps = CarouselPaginationItemPropsBasic & PropsToken;
/** Default property values. @keywords carousel, pagination, defaults */
export declare const defaults: Record<never, never>;