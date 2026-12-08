// md5:814e824b874dfbf594335637f66eeb72 true
import { type IconPropsBasic } from '@dxtmisha/constructor/Icon';

export declare const propsValues: {
    animationType: string[];
    size: string[];
    rounded: string[];
};

type PropsToken = {
    turn?: boolean;
    disabled?: boolean;
    hide?: boolean;
    asPalette?: boolean;
    dir?: boolean;
    overlay?: boolean;
    dynamic?: boolean;
    noPointerEvents?: boolean;
    start?: boolean;
    end?: boolean;
    high?: boolean;
    animationType?: 'type1' | 'type2';
    animationShow?: boolean;
    square?: boolean;
    circle?: boolean;
    rect?: boolean;
    size?: 'auto' | 'x' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl' | '4xl' | '5xl' | '6xl' | '7xl' | '8xl' | '9xl';
    inverse?: boolean;
    success?: boolean;
    error?: boolean;
    rounded?: 'auto' | 'sm' | 'md' | 'lg' | 'xl' | 'full';
};

/** Incoming component properties. @keywords icon, props */
export type IconProps = IconPropsBasic<ImageProps> & PropsToken;

/** Default property values. @keywords defaults */
export declare const defaults: Record<never, never>;