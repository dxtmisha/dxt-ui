// md5:7dc5564bd275c486761703ebc629280c true
import { type BarsPropsBasic } from '@dxtmisha/constructor/Bars';

export declare const propsValues: {
    padding: string[];
};

type PropsToken = {
    padding?: 'sm' | 'md' | 'lg' | 'ySm' | 'yMd' | 'yLg' | 'none';
    paddingByIndent?: boolean;
};

/** Component properties. @keywords bars, props */
export type BarsProps = BarsPropsBasic<IconProps, ButtonProps> & PropsToken;

/** Default property values. @keywords bars, defaults */
export declare const defaults: Record<never, never>;