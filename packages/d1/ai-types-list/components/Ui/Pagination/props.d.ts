// md5:af5ca9183ed02a14c428746212cb261b true
import { type PaginationPropsBasic } from '@dxtmisha/constructor/Pagination';

export declare const propsValues: {
    adaptive: string[];
    adaptiveMore: string[];
    adaptiveMorePrev: string[];
};

type PropsToken = {
    adaptive?: 'lineAlways' | 'lineSm' | 'lineMd' | 'lineLg' | 'lineXl' | 'line2xl';
    adaptiveMore?: 'lineAlways' | 'lineSm' | 'lineMd' | 'lineLg' | 'lineXl' | 'line2xl';
    adaptiveMorePrev?: 'lineAlways' | 'lineSm' | 'lineMd' | 'lineLg' | 'lineXl' | 'line2xl';
};

/** Pagination component properties. @keywords pagination, props */
export type PaginationProps = PaginationPropsBasic<IconProps, ButtonProps, MenuProps> & PropsToken;

/** Default property values. @keywords pagination, defaults */
export declare const defaults: Record<never, never>;