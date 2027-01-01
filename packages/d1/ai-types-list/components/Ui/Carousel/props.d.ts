// md5:3571c3830b5d5062e34945bd68baabcf true
import { type CarouselPropsBasic } from '@dxtmiha/constructor/Carousel';

/** Available option values for carousel properties @keywords carousel props values options */
export declare const propsValues: {
    snap: string[];
    snapAlign: string[];
    snapStop: string[];
    arrowsPosition: string[];
    paginationPosition: string[];
    align: string[];
    palette: string[];
};

/** Token-based carousel property overrides @keywords carousel props tokens options */
type PropsToken = {
    vertical?: boolean;
    bleed?: boolean;
    snap?: 'mandatory' | 'proximity' | 'none';
    snapAlign?: 'start' | 'center' | 'end' | 'none';
    snapStop?: 'normal' | 'always';
    arrowsPosition?: 'inside' | 'outside' | 'bottom' | 'top';
    paginationPosition?: 'inside' | 'outside' | 'top';
    align?: 'stretch' | 'start' | 'center' | 'end';
    palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black';
};

/** Carousel incoming property types @keywords carousel props properties */
export type CarouselProps = CarouselPropsBasic<ButtonProps, CarouselItemProps, CarouselPaginationProps, IconProps> & PropsToken;

/** Default property values for the carousel @keywords carousel defaults */
export declare const defaults: Record<never, never>;