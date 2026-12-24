// md5:bafa71d5491b1a690703701d185bd884 true
import { type BarsPropsBasic } from '@dxtmisha/constructor/Bars';
/** Available property values for the component. @keywords props values padding options */
export declare const propsValues: {
    padding: string[];
};
type PropsToken = {
    paddingByIndent?: boolean;
    padding?: 'sm' | 'md' | 'lg' | 'ySm' | 'yMd' | 'yLg' | 'none';
};
/** Incoming properties of the Bars component. @keywords Bars props properties token padding */
export type BarsProps = BarsPropsBasic<IconProps, ButtonProps> & PropsToken;
/** Default property values for the Bars component. @keywords defaults props values */
export declare const defaults: Record<never, never>;