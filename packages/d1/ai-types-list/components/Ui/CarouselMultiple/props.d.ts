// md5:a421909dcaa8ba02949438b761ef819f true
import { type CarouselMultiplePropsBasic } from '@dxtmisha/constructor/CarouselMultiple';

/** Available option values for carousel multiple properties. @keywords carousel options values */
export declare const propsValues: {
    snap: string[];
    snapAlign: string[];
    snapStop: string[];
    arrowsPosition: string[];
    paginationPosition: string[];
    align: string[];
    palette: string[];
};

/** Token-based properties for the carousel multiple component. @keywords carousel props tokens */
type PropsToken = {
    vertical?: boolean;
    bleed?: boolean;
    snap?: 'mandatory' | 'proximity' | 'none';
    snapAlign?: 'start' | 'center' | 'end' | 'none';
    snapStop?: 'normal' | 'always';
    arrowsPosition?: 'inside' | 'outside' | 'bottom' | 'top';
    paginationPosition?: 'inside' | 'outside' | 'top';
    align?: 'stretch' | 'start' | 'center' | 'end';
    itemAuto?: boolean;
    palette?: 'white' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'black';
};

/** Carousel multiple component properties. @keywords carousel multiple props */
export type CarouselMultipleProps = CarouselMultiplePropsBasic<ButtonProps, CarouselItemProps, CarouselPaginationProps, IconProps> & PropsToken;

/** Default values for the carousel multiple properties. @keywords carousel defaults */
export declare const defaults: Record<never, never>;