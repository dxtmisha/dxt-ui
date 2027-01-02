// md5:898b9a724bb114b817e4456e0100d28e true
import { type FooterPropsBasic } from '@dxtmisha/constructor/Footer';
/** Available property values. @keywords footer props values */
export declare const propsValues: {
    align: string[];
};
/** Type describing incoming properties. @keywords footer props properties */
export type FooterProps = FooterPropsBasic & {
    align?: 'stretch' | 'start' | 'center' | 'end';
    divider?: boolean;
};
/** Default value for property. @keywords footer defaults */
export declare const defaults: Record<never, never>;
export {};