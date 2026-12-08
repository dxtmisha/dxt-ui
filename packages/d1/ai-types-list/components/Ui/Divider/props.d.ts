// md5:1fe914c7d941ed79fb9fcbfe0b7627bc true
import { type DividerPropsBasic } from '@dxtmisha/constructor/Divider';

/** Available options for divider component properties @keywords divider, props, values */
export declare const propsValues: {
    size: string[];
    margin: string[];
};

type PropsToken = {
    size?: 'sm' | 'md' | 'lg';
    margin?: 'sm' | 'md' | 'lg' | 'none';
};

/** Properties for the Divider component @keywords divider, props */
export type DividerProps = DividerPropsBasic & PropsToken;

/** Default property values for the Divider component @keywords divider, defaults */
export declare const defaults: Record<never, never>;