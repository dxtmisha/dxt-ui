// md5:708948b966c398a24dd1f3b57361a53e true
import { type CarouselPaginationItemPropsBasic } from '@dxtmisha/constructor/CarouselPaginationItem';
/** Default allowed options for type, scale, and palette props @keywords carousel pagination defaults values */
export declare const propsValues: {
    type: string[];
    scale: string[];
    palette: string[];
};
/** Token-based styling and state props for carousel pagination items */
type PropsToken = {
    type?: 'bullet' | 'dot' | 'line';
    vertical?: boolean;
    selected?: boolean;
    readonly?: boolean;
    disabled?: boolean;
    scale?: 'none' | 'xs' | 'sm' | 'md';
    palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black';
};
/** Props for CarouselPaginationItem combining base props with token styling @keywords carousel pagination item props, bullet, dot, line */
export type CarouselPaginationItemProps = CarouselPaginationItemPropsBasic & PropsToken;
/** Default prop values for CarouselPaginationItem @keywords carousel pagination item defaults */
export declare const defaults: Record<never, never>;