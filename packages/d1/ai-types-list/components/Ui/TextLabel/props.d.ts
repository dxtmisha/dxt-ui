// md5:535d556cf7ee0a3f8017614741d6ad7a true
import { type TextLabelPropsBasic } from '@dxtmisha/constructor/TextLabel';

/** Available property values for TextLabel. @keywords size, values */
export declare const propsValues: {
    size: string[];
};
type PropsToken = {
    size?: 'xs' | 'sm' | 'md' | 'lg';
};
/** TextLabel component properties. @keywords text, label, props */
export type TextLabelProps = TextLabelPropsBasic & PropsToken;
/** Default property values. @keywords defaults */
export declare const defaults: Record<never, never>;