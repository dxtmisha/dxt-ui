// md5:ae0123171bff9e3ae65248c1a8289280 true
import { type CarouselPaginationItemPropsBasic } from '@dxtmisha/constructor/CarouselPaginationItem';

/** Available property values for carousel pagination item. @keywords carousel, pagination, props, values */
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
/** Properties for the carousel pagination item component. @keywords carousel, pagination, item, props */
export type CarouselPaginationItemProps = CarouselPaginationItemPropsBasic & PropsToken;
/** Default properties for carousel pagination item. @keywords carousel, pagination, item, defaults */
export declare const defaults: object;