// md5:9c2a1cb25b6649cc0147c352a0ac3064 true
import { type CollagePropsBasic } from '@dxtmisha/constructor/Collage';

/** Available collage property values. @keywords collage, props, values */
export declare const propsValues: {
    columns: string[];
    variant: string[];
};
type PropsToken = {
    columns?: '1' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9' | '10' | '11' | '12';
    variant?: 'standard' | 'quilted' | 'woven' | 'masonryHorizontal' | 'masonryVertical';
};
/** Collage component properties. @keywords collage, props */
export type CollageProps = CollagePropsBasic<CollageItemProps> & PropsToken;
/** Default property values. @keywords collage, defaults */
export declare const defaults: Record<never, never>;