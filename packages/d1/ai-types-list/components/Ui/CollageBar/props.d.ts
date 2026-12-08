// md5:92b8f6dae0752750ed1e30ebec138046 true
import { type CollageBarPropsBasic } from '@dxtmisha/constructor/CollageBar';
export declare const propsValues: {
    position: string[];
};
type PropsToken = {
    selected?: boolean;
    position?: 'top' | 'bottom' | 'static';
};
/** Properties for the CollageBar component. @keywords collage, bar, props */
export type CollageBarProps = CollageBarPropsBasic<IconProps, ButtonProps> & PropsToken;
/** Default property values. @keywords collage, bar, defaults */
export declare const defaults: Record<never, never>;