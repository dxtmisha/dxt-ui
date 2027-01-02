// md5:cee41efcad79a4887bc66bae7255ae59 true
import { type HeaderPropsBasic } from '@dxtmisha/constructor/Header';
export declare const propsValues: {
    tag: string[];
    align: string[];
};
type PropsToken = {
    tag?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
    align?: 'stretch' | 'start' | 'center' | 'end';
};
/** Incoming header properties. @keywords header props properties */
export type HeaderProps = HeaderPropsBasic<IconProps> & PropsToken;
/** Default values for properties. @keywords defaults property values */
export declare const defaults: Record<never, never>;
export {};